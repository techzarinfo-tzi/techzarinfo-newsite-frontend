import Hero from "@/components/home/Hero";
import Clients from "@/components/home/Clients";
import Welcome from "@/components/home/Welcome";
import FlightStage from "@/components/home/FlightStage";
import AiSolutions from "@/components/home/AiSolutions";
import Services from "@/components/home/Services";
import DevelopmentServices from "@/components/home/DevelopmentServices";
import Solutions from "@/components/home/Solutions";
import TziIntro from "@/components/home/TziIntro";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

// `absolute` skips the "%s | TechZar" template, since the brand is already in this title
export const metadata = withSeo({
  title: { absolute: "Software Development Company | Techzarinfo" },
  description:
    "Techzarinfo is a  software development company offering custom website and mobile app development, ERP, CRM, LMS, eCommerce, blockchain, and AI solutions.",
  keywords: [
    "software development company",
    "mobile app development company",
    "web application development company",
    "blockchain development services",

  ],
  alternates: {
    canonical: "/",
  },
});

export default function Home() {
  return (
    <RevealEach>
      <Hero />
      <Clients />
      <FlightStage>
        <Welcome />
        <div className="flight-spacer" aria-hidden="true" />
        <Services />
      </FlightStage>
      <AiSolutions />
      <TziIntro />
      <DevelopmentServices />
      <Solutions />
    </RevealEach>
  );
}
