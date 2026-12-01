import BlogFeatured from "@/components/blogs/BlogFeatured";
import BlogGrid from "@/components/blogs/BlogGrid";
import { getPosts, gridPage, latestWindow } from "@/lib/blog";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

const path = "/blogs";

export const metadata = withSeo({
  title: "Blog – AI, App & Blockchain Development Insights",
  description:
    "Practical guides and insights from TechZar on AI, web and mobile app development, e-commerce, blockchain, crypto exchanges and digital marketing.",
  keywords: [
    "technology blog",
    "AI development insights",
    "app development guides",
    "blockchain development blog",
    "crypto exchange development articles",
    "e-commerce development tips",
    "software development trends",
  ],
  alternates: {
    canonical: path,
  },
});

// ?category= and ?page= pick the grid page, so every page has its own link
export default async function BlogsPage({ searchParams }) {
  const { category, page } = await searchParams;
  const posts = await getPosts();
  // The newest post by publish date leads, and the carousel lists its 10-day window (newest first)
  const latest = latestWindow(posts);
  const featured = latest[0] ?? posts[0];

  return (
    <main className="bg-white px-4 pt-28 pb-20 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32 lg:pb-28">
      <div className="mx-auto max-w-7xl">
        <h1 className="sr-only">Blogs</h1>
        {featured ? (
          <RevealEach>
            <BlogFeatured featured={featured} latest={latest} />
            <BlogGrid {...gridPage(posts, { category, page })} />
          </RevealEach>
        ) : (
          <p className="py-24 text-center text-slate-500">No blogs have been published yet.</p>
        )}
      </div>
    </main>
  );
}
