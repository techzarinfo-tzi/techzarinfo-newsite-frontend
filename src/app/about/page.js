import AboutHero from "@/components/about/AboutHero";
import AboutMissionVision from "@/components/about/AboutMissionVision";
import AboutBuiltAround from "@/components/about/AboutBuiltAround";
import AboutCeoMessage from "@/components/about/AboutCeoMessage";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

const path = "/about";

export const metadata = withSeo({
  title: "About Us – Our Team, Mission & Vision",
  description:
    "Meet TechZar, a Chennai-based team building future-ready software, AI and app solutions that solve complex business challenges and drive real growth.",
  keywords: [
    "about TechZar",
    "Techzarinfo",
    "software company in Chennai",
    "IT services company in India",
    "technology partner for businesses",
    "custom software development team",
  ],
  alternates: {
    canonical: path,
  },
});

export default function AboutPage() {
  return (
    <RevealEach>
      <AboutHero />
      <AboutMissionVision />
      <AboutBuiltAround />
      <AboutCeoMessage />
    </RevealEach>
  );
}
