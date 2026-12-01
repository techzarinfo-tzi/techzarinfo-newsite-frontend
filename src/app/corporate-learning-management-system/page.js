import Clients from "@/components/home/Clients";
import LmsHero from "@/components/lms/LmsHero";
import LmsWhiteLabel from "@/components/lms/LmsWhiteLabel";
import LmsTailorMade from "@/components/lms/LmsTailorMade";
import LmsFeatureDrive from "@/components/lms/LmsFeatureDrive";
import LmsIndustries from "@/components/lms/LmsIndustries";
import LmsWhyChoose from "@/components/lms/LmsWhyChoose";
import LmsWhichFits from "@/components/lms/LmsWhichFits";
import EcommerceCta from "@/components/ecommerce/EcommerceCta";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

const path = "/corporate-learning-management-system";

export const metadata = withSeo({
  title: "Learning Management System for Online Training | LMS",
  description:
    "Simplify online learning with a powerful Learning Management System. Manage courses, track learner progress, and deliver engaging training anytime, anywhere.",
  keywords: [
    "Corporate learning management system",
    "White label learning management system",
    "E-learning app development company ",
   
  ],
  alternates: {
    canonical: path,
  },
});

export default function CorporateLearningManagementSystemPage() {
  return (
    <RevealEach>
      <LmsHero />
      <Clients/>
      <LmsWhiteLabel />
      <LmsTailorMade />
      <LmsFeatureDrive />
      <LmsIndustries />
      <LmsWhyChoose />
      <LmsWhichFits />
      {/* The e-commerce page's CTA, with the LMS page's copy */}
      <EcommerceCta
        title="Make Your Next Training Program Easier"
        text="Bring everything together in a learning platform designed around how your teams actually learn."
        guide="lmsCta"
      />
    </RevealEach>
  );
}
