import ErpHero from "@/components/erp/ErpHero";
import Clients from "@/components/home/Clients";
import ErpWhatIs from "@/components/erp/ErpWhatIs";
import ErpServices from "@/components/erp/ErpServices";
import ErpFeaturesOrbit from "@/components/erp/ErpFeaturesOrbit";
import ErpBenefits from "@/components/erp/ErpBenefits";
import ErpCostEstimator from "@/components/erp/ErpCostEstimator";
import ErpIndustries from "@/components/erp/ErpIndustries";
import ErpTechnologies from "@/components/erp/ErpTechnologies";
import ErpFaq from "@/components/erp/ErpFaq";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

const path = "/erp-software-development";

export const metadata = withSeo({
  title: " ERP Software Development Company",
  description:
    " Techzarinfo is an ERP software development company offering custom ERP solutions for manufacturing, construction, logistics, and enterprise management.",
  keywords: [
    "erp software development",
    "erp software developers in india",
    "erp software development service",
    "custom erp software development",
    "erp software developer",
    "custom erp software development services",
    "custom erp software development company",
  ],
  alternates: {
    canonical: path,
  },
});

export default function ErpSoftwareDevelopmentPage() {
  return (
    <RevealEach>
      <ErpHero />
      <Clients />
      <ErpWhatIs />
      <ErpServices />
      <ErpFeaturesOrbit />
      <ErpBenefits />
      <ErpCostEstimator />
      <ErpIndustries />
      <ErpTechnologies />
      <ErpFaq />
    </RevealEach>
  );
}
