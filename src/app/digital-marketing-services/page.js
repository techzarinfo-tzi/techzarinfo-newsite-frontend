import MarketingHero from "@/components/marketing/MarketingHero";
import MarketingGrowOnline from "@/components/marketing/MarketingGrowOnline";
import MarketingWhyChoose from "@/components/marketing/MarketingWhyChoose";
import MarketingRoadmap from "@/components/marketing/MarketingRoadmap";
import MarketingIndustries from "@/components/marketing/MarketingIndustries";
import MarketingOffers from "@/components/marketing/MarketingOffers";
import MarketingFaq from "@/components/marketing/MarketingFaq";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

const path = "/digital-marketing-services";

export const metadata = withSeo({
  title: "Digital Marketing Agency in India | Techzarinfo",
  description:
    "Grow your brand beyond traditional marketing. Techzarinfo offers digital marketing solutions covering SEO, Google Ads, Meta Ads, and social media management.",
  keywords: [
    "Digital Marketing Agency in India",
    "Digital Marketing Company in Chennai",
    "Digital Marketing Services in India",
    "Digital Marketing Services in Chennai",
    "Social Media Marketing agency in India",
  
  ],
  alternates: {
    canonical: path,
  },
});

export default function DigitalMarketingServicesPage() {
  return (
    <RevealEach>
      <MarketingHero />
      <MarketingGrowOnline />
      <MarketingWhyChoose />
      <MarketingRoadmap />
      <MarketingIndustries />
      <MarketingOffers />
      <MarketingFaq />
    </RevealEach>
  );
}
