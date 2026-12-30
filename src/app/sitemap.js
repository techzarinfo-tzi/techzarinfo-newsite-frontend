import { siteConfig } from "@/config/site";
import { getPosts, postPath } from "@/lib/blog";

// Every public page, for search engines (/sitemap.xml). /demo-booked is left out: it is a
// Calendly redirect target marked noindex. Add new pages here as they are created. Blog posts are
// added from the backend.
const PAGES = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  // Services
  { path: "/web-development-company-in-chennai", priority: 0.9 },
  { path: "/artificial-intelligence", priority: 0.9 },
  { path: "/blockchain-app-development-services", priority: 0.9 },
  { path: "/cryptocurrency-exchange-development-company", priority: 0.9 },
  { path: "/ecommerce-website-development-company-in-india", priority: 0.9 },
  { path: "/smart-digital-banking-solution", priority: 0.9 },
  { path: "/digital-marketing-services", priority: 0.9 },
  { path: "/hire-a-developer", priority: 0.9 },
  // Products
  { path: "/corporate-learning-management-system", priority: 0.9 },
  { path: "/erp-software-development", priority: 0.9 },
  { path: "/custom-crm-solutions", priority: 0.9 },
  { path: "/cmms-application", priority: 0.9 },
  { path: "/school-management-system-software", priority: 0.9 },
  { path: "/transport-management-software", priority: 0.9 },
  { path: "/fleet-management-software-development", priority: 0.9 },
  { path: "/fleet-management-software-development-in-malaysia", priority: 0.8 },
  // Company
  { path: "/about", priority: 0.7 },
  { path: "/careers", priority: 0.7, changeFrequency: "weekly" },
  { path: "/contact-us", priority: 0.7 },
  { path: "/blogs", priority: 0.7, changeFrequency: "daily" },
  // Legal
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" },
];

// Rebuilt at most every 5 minutes, like the blog listing it reads
export const revalidate = 300;

// Next writes each url into the XML as is, and a few slugs contain "&" (which would make the whole
// sitemap invalid XML), so the characters XML reserves are escaped here
const xmlEscape = (text) =>
  text.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[ch]);

// Only what the sitemap needs from each post
const toEntry = (post) => ({ slug: post.slug, updatedAt: post.updatedAt || post.createdAt });

export default async function sitemap() {
  const lastModified = new Date();
  const pages = PAGES.map(({ path, priority, changeFrequency = "monthly" }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));

  // getPosts never throws: if the backend is down the sitemap still lists every page above
  let posts = [];
  try {
    posts = await getPosts(toEntry);
  } catch {
    posts = [];
  }
  const blogPosts = posts
    .filter((post) => post.slug)
    .map((post) => {
      const updated = new Date(post.updatedAt);
      return {
        url: xmlEscape(`${siteConfig.url}${postPath(post.slug)}`),
        ...(Number.isNaN(updated.getTime()) ? {} : { lastModified: updated }),
        changeFrequency: "monthly",
        priority: 0.6,
      };
    });

  return [...pages, ...blogPosts];
}
