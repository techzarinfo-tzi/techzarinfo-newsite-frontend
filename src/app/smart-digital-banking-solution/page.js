import BankingHero from "@/components/banking/BankingHero";
import Clients from "@/components/home/Clients";
import BankingSmartInvestment from "@/components/banking/BankingSmartInvestment";
import BankingSolutions from "@/components/banking/BankingSolutions";
import BankingWhoWeServe from "@/components/banking/BankingWhoWeServe";
import BankingTechStack from "@/components/banking/BankingTechStack";
import BankingApproach from "@/components/banking/BankingApproach";
import BankingFaq from "@/components/banking/BankingFaq";
import BankingCta from "@/components/banking/BankingCta";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

const path = "/smart-digital-banking-solution";

export const metadata = withSeo({
  title: "Digital Banking & Neobank Development Company",
  description:
    "TechZar builds secure digital banking and neobank platforms for banks and fintechs, with mobile banking apps, real-time payments and AI-powered automation.",
  keywords: [
    "digital banking solutions",
    "neobank development company",
    "digital banking software development",
    "mobile banking app development",
    "fintech software development",
    "banking app development company",
    "real-time payment solutions",
  ],
  alternates: {
    canonical: path,
  },
});

export default function SmartDigitalBankingSolutionPage() {
  return (
    <RevealEach>
      <BankingHero />
       <Clients />
      <BankingSmartInvestment />
      <BankingSolutions />
      <BankingWhoWeServe />
      <BankingTechStack />
      <BankingApproach />
      <BankingFaq />
      <BankingCta />
    </RevealEach>
  );
}
