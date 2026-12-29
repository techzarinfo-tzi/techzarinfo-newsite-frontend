import fs from "node:fs/promises";
import path from "node:path";
import { apiUrl } from "@/lib/blog";

// Culture page photos, from two places, grouped into albums (one heading each on the page):
//
//   1. The site's own photos in public/culture: each folder is an album (titles and order below;
//      a new folder shows up as a new album automatically, titled from its name).
//   2. Photos published from the admin panel (Culture Photos), served by the website backend, each
//      under a title (its album): one matching a site album (case-insensitive) joins that album, a
//      new title makes a new album. Older photos saved without a title aren't shown.
//
// Album order: new admin-only albums first (newest first), then the site albums in the order
// below, then any other folder. Within an album, admin photos (newest first)
// come before the site's photos. The page is re-read every minute (app/culture/page.js), so a
// newly published photo shows up shortly after. An unreachable backend just leaves out the admin
// photos instead of failing the page.

// Cache tag the backend revalidates (via /api/revalidate) when a photo is added, edited or
// deleted, so the change shows on the next page load; the minute below stays as a fallback.
export const CULTURE_TAG = "culture";

const CULTURE_DIR = path.join(process.cwd(), "public", "culture");
const IMAGE_EXT = /\.(jpe?g|png|webp|gif|avif)$/i;

// The site albums: their titles, the folders they're made of and, for photos sitting loose in
// public/culture, which album they belong to (a loose photo no album claims isn't shown)
const SITE_ALBUMS = [
  {
    title: "Awards & Recognition",
    folders: ["Employee-of-the-month-awards"],
    files: ["Mr-Ahamed-Hakul-Mubeen-gets-award-for-employee-of-the-year-2021-2022.jpg"],
    // Employee of the year first, then the monthly awards newest first
    sort: "awards",
  },
  { title: "Office Inauguration", folders: ["Office-Inauguration"] },
  // Festivals under one heading (admin photos titled "… Celebration …" join it too, see albumKey)
  { title: "Festival Celebration", folders: ["Pongal-Celebration-2022", "New-Year-Celebration-2022"] },
  { title: "Birthday Celebrations", folders: ["Birthday-Celebrations"] },
  { title: "When TZI Team Gathers Out", folders: ["When-TZI-Team-Gathers-Out"] },
];

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const naturally = new Intl.Collator("en", { numeric: true, sensitivity: "base" }).compare;
// The heading a title goes under: case and spacing ignored; birthdays ("Birthday Celebration")
// go under Birthday Celebrations, and any other celebration ("Pongal Celebration 2022", "Diwali")
// under Festival Celebration
const albumKey = (title) => {
  const key = title.trim().toLowerCase().replace(/\s+/g, " ");
  if (/\bbirthday/.test(key)) return "birthday celebrations";
  return /\bcelebrat/.test(key) ? "festival celebration" : key;
};

// "Employee-of-the-month-awards" -> "Employee of the month awards"
const titleFromFolder = (folder) => {
  const words = folder.replace(/[-_]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

// Alt text from the file names: "Mr-Archunan-receiving-employee-of-the-month-award-for-June-2021"
// reads as it is (only a short trailing photo number like "-12" is dropped, never a year). Generic
// names, ones shared by several photos of the album ("New-Office-Inaguration-1", "-2"...) or made
// only of the album's own words ("pongal_celebration_3"), become "<album>, photo <n>".
const baseName = (file) =>
  file
    .replace(IMAGE_EXT, "")
    .replace(/[-_](scaled|cropped)\b/gi, "")
    .replace(/[-_]+/g, " ")
    .replace(/(\s\d{1,2})+$/, "")
    .trim();

function altsFor(files, album) {
  const bases = files.map(baseName);
  const counts = new Map();
  for (const b of bases) counts.set(b.toLowerCase(), (counts.get(b.toLowerCase()) || 0) + 1);
  const albumWords = new Set(albumKey(album).split(" "));
  return bases.map((base, i) => {
    const albumLike = base
      .toLowerCase()
      .split(" ")
      .every((w) => albumWords.has(w));
    const generic = !base || counts.get(base.toLowerCase()) > 1 || albumLike;
    return generic ? `${album}, photo ${i + 1}` : base.charAt(0).toUpperCase() + base.slice(1);
  });
}

// Monthly award photos by date, newest first; "employee of the year" ahead of them all
const awardRank = (file) => {
  const name = file.toLowerCase();
  if (name.includes("employee-of-the-year")) return Infinity;
  const m = name.match(/(january|february|march|april|may|june|july|august|september|october|november|december)-(\d{4})/);
  return m ? Number(m[2]) * 12 + MONTHS.indexOf(m[1]) : -Infinity;
};

const listImages = async (dir) => {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    return entries.filter((e) => e.isFile() && IMAGE_EXT.test(e.name)).map((e) => e.name);
  } catch {
    return [];
  }
};

// Photo sizes, so the gallery can lay out every photo straight away instead of waiting for them all
// to download. Read with sharp (installed with Next.js for image optimisation); without it the
// sizes are just unknown and the gallery measures the photos as they load. Remembered per file
// (site photos: until the file changes; uploads never change).
const sizeCache = new Map();
let sharpModule;
const loadSharp = async () => {
  if (sharpModule === undefined) sharpModule = await import("sharp").then((m) => m.default ?? m).catch(() => null);
  return sharpModule;
};
// EXIF orientations 5-8 are rotated a quarter turn: the shown width is the stored height
const sizeOf = ({ width, height, orientation }) =>
  width && height ? (orientation >= 5 ? { width: height, height: width } : { width, height }) : null;

async function siteImageSize(file) {
  try {
    const { mtimeMs } = await fs.stat(file);
    const key = `${file}:${mtimeMs}`;
    if (!sizeCache.has(key)) {
      const sharp = await loadSharp();
      sizeCache.set(key, sharp ? sizeOf(await sharp(file).metadata()) : null);
    }
    return sizeCache.get(key);
  } catch {
    return null;
  }
}

// Uploads are only fetched far enough to read the header (the first 256 KB)
async function remoteImageSize(url) {
  if (sizeCache.has(url)) return sizeCache.get(url);
  let size = null;
  try {
    const sharp = await loadSharp();
    if (sharp) {
      const res = await fetch(url, { headers: { Range: "bytes=0-262143" }, signal: AbortSignal.timeout(4000), cache: "no-store" });
      if (res.ok) size = sizeOf(await sharp(Buffer.from(await res.arrayBuffer())).metadata());
    }
  } catch {
    size = null;
  }
  // Failures aren't remembered, so they're retried on the next page build
  if (size) sizeCache.set(url, size);
  return size;
}

async function getSiteAlbums() {
  let entries = [];
  try {
    entries = await fs.readdir(CULTURE_DIR, { withFileTypes: true });
  } catch {
    return [];
  }
  const folders = entries.filter((e) => e.isDirectory()).map((e) => e.name);
  const looseFiles = entries.filter((e) => e.isFile() && IMAGE_EXT.test(e.name)).map((e) => e.name);
  const configured = new Set(SITE_ALBUMS.flatMap((a) => a.folders));

  const defs = [
    ...SITE_ALBUMS,
    // Folders added later, in name order, titled from the folder name
    ...folders
      .filter((f) => !configured.has(f))
      .sort(naturally)
      .map((f) => ({ title: titleFromFolder(f), folders: [f] })),
  ];

  const albums = [];
  for (const def of defs) {
    const files = [];
    for (const folder of def.folders) {
      if (!folders.includes(folder)) continue;
      // Folder by folder, in the order listed (an album made of several folders keeps them together)
      const names = (await listImages(path.join(CULTURE_DIR, folder))).sort(naturally);
      for (const name of names) files.push({ name, rel: `${folder}/${name}` });
    }
    for (const name of def.files || []) if (looseFiles.includes(name)) files.push({ name, rel: name });
    if (!files.length) continue;
    if (def.sort === "awards") files.sort((a, b) => awardRank(b.name) - awardRank(a.name));
    const alts = altsFor(
      files.map((f) => f.name),
      def.title
    );
    const sizes = await Promise.all(files.map((f) => siteImageSize(path.join(CULTURE_DIR, f.rel))));
    albums.push({
      title: def.title,
      photos: files.map((f, i) => ({ id: `site:${f.rel}`, title: alts[i], src: `/culture/${f.rel}`, ...sizes[i] })),
    });
  }

  return albums;
}

async function getAdminPhotos() {
  try {
    const res = await fetch(`${apiUrl}/get-culture`, { next: { revalidate: 60, tags: [CULTURE_TAG] } });
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    // Already newest first. Untitled photos aren't shown, so their sizes aren't needed.
    const photos = data
      .filter((photo) => photo?.image)
      .map((photo) => ({
        id: photo._id,
        title: photo.title || "",
        album: typeof photo.album === "string" ? photo.album.trim() : "",
        src: `${apiUrl}/uploads/${encodeURIComponent(photo.image)}`,
      }));
    const sizes = await Promise.all(photos.map((p) => (p.album ? remoteImageSize(p.src) : null)));
    return photos.map((p, i) => ({ ...p, ...sizes[i] }));
  } catch {
    return [];
  }
}

/**
 * The Culture page's albums, in page order. Each photo's `src` is the original image (a /public
 * path or the backend's upload URL), which the gallery loads through the image optimiser at the
 * size it needs (lib/imageUrl.js); `width`/`height` are set when known.
 * @returns {Promise<{ title: string, photos: { id: string, title: string, src: string, width?: number, height?: number }[] }[]>}
 */
export async function getCultureAlbums() {
  const [siteAlbums, adminPhotos] = await Promise.all([getSiteAlbums(), getAdminPhotos()]);

  const siteByKey = new Map(siteAlbums.map((a) => [albumKey(a.title), a]));
  const adminByKey = new Map(); // album key -> { title, photos }, in order of their newest photo
  for (const { album, ...photo } of adminPhotos) {
    // Photos without a title have no heading to go under, so they aren't shown
    if (!album) continue;
    const key = albumKey(album);
    if (!adminByKey.has(key)) adminByKey.set(key, { title: siteByKey.get(key)?.title || album, photos: [] });
    adminByKey.get(key).photos.push(photo);
  }

  const result = [];
  // New albums made in the admin panel, newest first
  for (const [key, album] of adminByKey) if (!siteByKey.has(key)) result.push(album);
  // The site albums, with any admin photos of the same album ahead of the site's own
  for (const album of siteAlbums) {
    const extra = adminByKey.get(albumKey(album.title))?.photos || [];
    result.push({ title: album.title, photos: [...extra, ...album.photos] });
  }
  return result;
}
