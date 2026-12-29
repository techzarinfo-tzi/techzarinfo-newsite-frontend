import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatTitle, getPost, getRelatedPosts, postImage, postPath, postType } from "@/lib/blog";
import { jsonLdHtml, postHtml, postSchemas, readingMinutes } from "@/lib/blogContent";
import { withSeo } from "@/lib/seo";
import { BlogCard } from "@/components/blogs/BlogGrid";
import PostHeroImage from "@/components/blogs/PostHeroImage";
import RevealEach from "@/components/common/RevealEach";

// Each post is rendered the first time it is visited, then served from the cache and refreshed in
// the background at most every 5 minutes (ISR). Nothing is rendered at build time: the backend is
// rate limited, and 574+ posts would all be fetched at once. A post published later works straight
// away, and a deleted one turns into a 404 on its next refresh.
export const revalidate = 300;

export async function generateStaticParams() {
  return [];
}

// Next passes some characters of the segment still URL-encoded (/blogs/tried-&-tested... arrives
// as "tried-%26-tested..."), so the slug is decoded once before it is looked up
const decodeSlug = (slug) => {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
};

// One API read per render, shared by the metadata and the page
const loadPost = cache(async (param) => {
  const post = await getPost(decodeSlug(param));
  if (!post) notFound();
  return post;
});

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const formatDate = (value) => {
  const time = Date.parse(value);
  return Number.isNaN(time) ? "" : dateFormat.format(time);
};

// The stored meta title, without a "| techzarinfo" ending (the site template adds "| TechZar")
const metaTitle = (post) => {
  const title = String(post.meta_title || "").replace(/\s*[|\-–—]\s*techzar(info)?\s*$/i, "").trim();
  return formatTitle(title || post.title);
};

const sentence = (text) => {
  const value = String(text || "").replace(/\s+/g, " ").trim();
  return value.charAt(0).toUpperCase() + value.slice(1);
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await loadPost(slug);
  const title = metaTitle(post);
  const description = sentence(post.meta_description) || undefined;
  const image = postImage(post);
  const keywords = String(post.keywords || "")
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);
  const images = image ? { openGraph: [{ url: image, alt: formatTitle(post.title) }], twitter: [image] } : null;

  return withSeo({
    title,
    description,
    ...(keywords.length ? { keywords } : {}),
    alternates: { canonical: postPath(post.slug) },
    openGraph: {
      type: "article",
      ...(post.createdAt ? { publishedTime: post.createdAt } : {}),
      ...(post.updatedAt ? { modifiedTime: post.updatedAt } : {}),
      ...(postType(post) ? { section: postType(post) } : {}),
      // Without a cover image the site's default card is kept
      ...(images ? { images: images.openGraph } : {}),
    },
    ...(images ? { twitter: { images: images.twitter } } : {}),
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await loadPost(slug);
  const related = await getRelatedPosts(post);

  const title = formatTitle(post.title);
  const html = postHtml(post);
  const schemas = postSchemas(post);
  const type = postType(post);
  const published = formatDate(post.createdAt);
  const meta = [type, published, `${readingMinutes(html)} min read`].filter(Boolean);

  return (
    <main className="bg-white px-4 pt-28 pb-20 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32 lg:pb-28">
      {schemas.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(data) }} />
      ))}

      <article className="mx-auto max-w-5xl">
        <header className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="blog-rise text-sm">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 rounded-md font-medium text-[#0A50A5] hover:underline focus-visible:ring-2 focus-visible:ring-[#0A50A5] focus-visible:outline-none"
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="size-4">
                <path d="m12 5-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              All Blogs
            </Link>
          </nav>
          <p className="blog-rise mt-6 text-xs font-semibold tracking-wide text-[#0A50A5] sm:text-sm" style={{ "--rise-delay": "0.05s" }}>
            {meta.map((item, i) => (
              <span key={item}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                {item === published ? <time dateTime={post.createdAt}>{item}</time> : item}
              </span>
            ))}
          </p>
          <h1
            className="blog-rise mt-3 text-[28px] text-balance font-semibold leading-[1.2] tracking-tight text-[#002461] sm:text-[36px] lg:text-[44px]"
            style={{ "--rise-delay": "0.1s" }}
          >
            {title}
          </h1>
        </header>

        <PostHeroImage src={postImage(post)} alt={title} />

        {/* Sanitized on the server (see postHtml) */}
        <div className="blog-content mx-auto mt-10 max-w-3xl sm:mt-12" dangerouslySetInnerHTML={{ __html: html }} />
      </article>

      {related.length > 0 && (
        <RevealEach>
          <section aria-labelledby="related-blogs" className="relative isolate mx-auto mt-20 max-w-7xl sm:mt-24">
            {/* The listing grid's sky-blue haze, for the same glass cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-10 bottom-0 -z-10"
              style={{
                background:
                  "radial-gradient(40% 40% at 12% 30%, rgba(179, 216, 248, 0.45), transparent 70%), radial-gradient(38% 40% at 88% 60%, rgba(198, 231, 250, 0.55), transparent 70%)",
              }}
            />
            <h2 id="related-blogs" className="text-lg font-bold text-[#0A50A5] sm:text-xl">
              Related Blogs
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:mt-8 lg:grid-cols-3 lg:gap-8">
              {related.map((item) => (
                <BlogCard key={item.id} post={item} />
              ))}
            </ul>
          </section>
        </RevealEach>
      )}
    </main>
  );
}
