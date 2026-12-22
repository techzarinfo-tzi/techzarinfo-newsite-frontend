import CultureGallery from "@/components/culture/CultureGallery";
import { getCultureAlbums } from "@/lib/culture";
import { withSeo } from "@/lib/seo";

const path = "/culture";

export const metadata = withSeo({
  title: "Life at TechZar – Our Culture",
  description:
    "Take a look inside TechZar: our people, celebrations, events and the everyday moments that shape our work culture.",
  keywords: [
    "life at TechZar",
    "TechZar culture",
    "company culture",
    "work culture at an IT company",
    "team events and celebrations",
  ],
  alternates: {
    canonical: path,
  },
});

// The site's own photos (public/culture) and those published from the admin panel (Culture
// Photos), grouped into albums, one heading and gallery each (lib/culture.js). Re-read every minute.
export const revalidate = 60;

export default async function CulturePage() {
  const albums = await getCultureAlbums();
  return (
    <>
      <h1 className="sr-only">Life at Techzarinfo</h1>
      {albums.length ? (
        albums.map((album) => <CultureGallery key={album.title} title={album.title} photos={album.photos} />)
      ) : (
        <CultureGallery photos={[]} />
      )}
    </>
  );
}
