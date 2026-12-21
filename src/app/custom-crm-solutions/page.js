import CrmHero from "@/components/crm/CrmHero";
import Clients from "@/components/home/Clients";
import CrmCustomDevelopment from "@/components/crm/CrmCustomDevelopment";
import CrmOneStopServices from "@/components/crm/CrmOneStopServices";
import CrmBenefits from "@/components/crm/CrmBenefits";
import CrmDecodeLosses from "@/components/crm/CrmDecodeLosses";
import CrmFeatures from "@/components/crm/CrmFeatures";
import CrmProcess from "@/components/crm/CrmProcess";
import CrmWhyRecognized from "@/components/crm/CrmWhyRecognized";
import CrmIndustries from "@/components/crm/CrmIndustries";
import CrmTechnologies from "@/components/crm/CrmTechnologies";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

const path = "/custom-crm-solutions";

export const metadata = withSeo({
  title: "CRM Development Company | Sales CRM",
  description:
    "Techzarinfo is a CRM development company offering custom sales CRM software to manage leads, track sales pipelines, automate follow-ups, and improve customer relationships.",
  keywords: [
    "crm software development company",
    "crm development company",
    "crm software development",
    "crm development services",
    "Sales CRM Software",
    "Lead CRM Software",
    "Custom CRM development",
    "Custom CRM development Company",
    "Sales Lead Management Software",
  ],
  alternates: {
    canonical: path,
  },
});

export default function CustomCrmSolutionsPage() {
  return (
    <RevealEach>
      <CrmHero />
      <Clients />
      <CrmCustomDevelopment />
      <CrmOneStopServices />
      <CrmBenefits />
      <CrmDecodeLosses />
      <CrmFeatures />
      <CrmProcess />
      <CrmWhyRecognized />
      <CrmIndustries />
      <CrmTechnologies />
    </RevealEach>
  );
}
