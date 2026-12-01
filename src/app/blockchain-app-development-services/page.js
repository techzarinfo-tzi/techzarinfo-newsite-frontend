import BlockchainHero from "@/components/blockchain/BlockchainHero";
import BlockchainWhatIs from "@/components/blockchain/BlockchainWhatIs";
import BlockchainServices from "@/components/blockchain/BlockchainServices";
import BlockchainCryptoServices from "@/components/blockchain/BlockchainCryptoServices";
import BlockchainWhyChoose from "@/components/blockchain/BlockchainWhyChoose";
import BlockchainBenefits from "@/components/blockchain/BlockchainBenefits";
import BlockchainTechnologies from "@/components/blockchain/BlockchainTechnologies";
import BlockchainRoadmap from "@/components/blockchain/BlockchainRoadmap";
import BlockchainFaq from "@/components/blockchain/BlockchainFaq";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

const path = "/blockchain-app-development-services";

export const metadata = withSeo({
  title: "Blockchain Development Company | Techzarinfo",
  description:
    " Looking for a blockchain development company? We builds crypto exchanges, crypto wallets, DeFi platforms, and Web3 solutions tailored to your business needs",
  keywords: [
    "Blockchain Development Company",
    "Blockchain Development Services",
    " Blockchain App Development Company in India ",
    "Top Blockchain App Development Company",
    "Blockchain Development Solutions",
    "Blockchain App Development Company",
    " Blockchain App Development Services",
    "Blockchain Software Developers",
    "Hire Blockchain Developers",
  ],
  alternates: {
    canonical: path,
  },
});

export default function BlockchainAppDevelopmentServicesPage() {
  return (
    <RevealEach>
      <BlockchainHero />
      <BlockchainWhatIs />
      <BlockchainServices />
      <BlockchainWhyChoose />
      <BlockchainBenefits />
      <BlockchainCryptoServices />
      <BlockchainTechnologies />
      <BlockchainRoadmap />
      <BlockchainFaq />
    </RevealEach>
  );
}
