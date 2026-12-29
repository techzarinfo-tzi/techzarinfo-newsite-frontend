import path from "node:path";
import { fileURLToPath } from "node:url";
import { legacyRedirects } from "./src/config/legacyRedirects.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// The backend's uploads folder (NEXT_PUBLIC_API_URL, as the site uses it), for the image optimiser
const apiUploads = (() => {
  try {
    const { origin } = new URL(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000");
    return new URL(`${origin}/uploads/**`);
  } catch {
    return null;
  }
})();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Lets phones/laptops on the same Wi-Fi load the dev server by IP (e.g. http://192.168.1.43:3000).
  // Any 192.168.x.x address, so it keeps working when the router hands out a new IP. Dev only.
  allowedDevOrigins: ["192.168.*.*"],
  images: {
    formats: ["image/avif", "image/webp"],
    // The backend's uploads (e.g. Culture photos) can be optimised too. Local addresses (the
    // backend at localhost in development) are only allowed while running `next dev`.
    remotePatterns: apiUploads ? [apiUploads] : [],
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // The Contact Us page moved from /contact to /contact-us; keep old links and bookmarks working
  async redirects() {
    return [{ source: "/contact", destination: "/contact-us", permanent: true }, ...legacyRedirects];
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
