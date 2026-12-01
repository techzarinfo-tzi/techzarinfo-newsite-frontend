import CmmsHero from "@/components/cmms/CmmsHero";
import Clients from "@/components/home/Clients";
import CmmsAppDevelopment from "@/components/cmms/CmmsAppDevelopment";
import CmmsServices from "@/components/cmms/CmmsServices";
import CmmsFeaturesOrbit from "@/components/cmms/CmmsFeaturesOrbit";
import CmmsBenefits from "@/components/cmms/CmmsBenefits";
import CmmsDataAction from "@/components/cmms/CmmsDataAction";
import CmmsWhyChoose from "@/components/cmms/CmmsWhyChoose";
import CmmsFaq from "@/components/cmms/CmmsFaq";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

const path = "/cmms-application";

export const metadata = withSeo({
  title: "CMMS Development Company | CMMS Software Solutions",
  description:
    "Simplify maintenance operations with Techzarinfo's CMMS software solutions. Manage equipment, schedule inspections, track maintenance tasks, and improve asset performance.",
  keywords: [
    "cmms software development company",
    "Custom CMMS Software Development",
    "cmms software solutions",
   
  ],
  alternates: {
    canonical: path,
  },
});

export default function CmmsApplicationPage() {
  return (
    <RevealEach>
      <CmmsHero />
      <Clients />
      <CmmsAppDevelopment />
      <CmmsServices />
      <CmmsFeaturesOrbit />
      <CmmsBenefits />
      <CmmsDataAction />
      <CmmsWhyChoose />
      <CmmsFaq />
    </RevealEach>
  );
}
