import LogisticsHero from "@/components/logistics/LogisticsHero";
import LogisticsStats from "@/components/logistics/LogisticsStats";
import LogisticsPlatform from "@/components/logistics/LogisticsPlatform";
import LogisticsChallenges from "@/components/logistics/LogisticsChallenges";
import LogisticsAiPlatform from "@/components/logistics/LogisticsAiPlatform";
import LogisticsProducts from "@/components/logistics/LogisticsProducts";
import LogisticsCta from "@/components/logistics/LogisticsCta";
import RevealEach from "@/components/common/RevealEach";
import { geist } from "@/components/logistics/fonts";
import { withSeo } from "@/lib/seo";

const path = "/transport-management-software";

export const metadata = withSeo({
  title: "Transport Management Software | Logistics App Development",
  description:
    "Techzarinfo builds custom transport management software, logistics websites and mobile apps: online bookings, driver apps, real-time shipment tracking, fleet management and AI route optimization, all in one platform.",
  keywords: [
    "transport management software",
    "transport management system",
    "logistics app development company",
    "logistics software development",
    "shipment tracking app development",
    "fleet management software",
    "transport booking app",
    "delivery app development",
    "AI logistics platform",
  ],
  alternates: {
    canonical: path,
  },
});

export default function TransportManagementSoftwarePage() {
  return (
    <div className={`${geist.className} w-full bg-[#f4f2ee]`}>
      <RevealEach>
        <LogisticsHero />
        <LogisticsStats />
        <LogisticsPlatform />
        <LogisticsChallenges />
        <LogisticsAiPlatform />
        <LogisticsProducts />
        <LogisticsCta />
      </RevealEach>
    </div>
  );
}
