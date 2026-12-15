import { Geist, Inter } from "next/font/google";

// The logistics landing page is set in Geist (the rest of the site uses Plus Jakarta Sans from the
// root layout). Loaded here so only this route downloads it.
export const geist = Geist({
  subsets: ["latin"],
  display: "swap",
});

// Inter is only used by the stats strip below the hero, so it isn't preloaded
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: false,
});
