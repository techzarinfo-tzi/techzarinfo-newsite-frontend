import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { POSTS_TAG } from "@/lib/blog";
import { CAREERS_TAG } from "@/lib/careers";
import { CULTURE_TAG } from "@/lib/culture";

// Called by the website backend after an admin creates, edits or deletes a blog post, job
// opening or culture photo, so the change shows on the very next page load:
//
//   POST /api/revalidate
//   Authorization: Bearer <REVALIDATE_SECRET>
//   { "tag": "posts" | "careers" | "culture" }
//
// The pages keep their normal cache times; this only clears the cached data for one tag.

const TAGS = new Set([POSTS_TAG, CAREERS_TAG, CULTURE_TAG]);

// Constant-time comparison. Both sides are hashed first so they are always the same length.
const digest = (value) => createHash("sha256").update(value).digest();
function authorized(request) {
  // Read on every request (at runtime, never built into the site)
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return false;
  const header = request.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice("Bearer ".length) : "";
  return timingSafeEqual(digest(token), digest(secret)) && token.length > 0;
}

export async function POST(request) {
  if (!authorized(request)) {
    return Response.json({ revalidated: false, message: "Unauthorized" }, { status: 401 });
  }

  let tag;
  try {
    ({ tag } = await request.json());
  } catch {
    tag = undefined;
  }
  if (typeof tag !== "string" || !TAGS.has(tag)) {
    return Response.json({ revalidated: false, message: "Unknown tag" }, { status: 400 });
  }

  // expire: 0 means the old copy is never served again: the next visit waits for fresh data
  revalidateTag(tag, { expire: 0 });
  return Response.json({ revalidated: true, tag });
}
