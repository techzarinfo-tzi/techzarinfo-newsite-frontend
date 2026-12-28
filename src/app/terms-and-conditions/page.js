import LegalPage from "@/components/legal/LegalPage";
import { termsAndConditions } from "@/config/legal";
import { withSeo } from "@/lib/seo";

export const metadata = withSeo({
  title: "Terms and Conditions",
  description:
    "The terms and conditions for using the TechZarInfo website and services, including intellectual property, liability and governing law.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
});

export default function TermsAndConditionsPage() {
  return <LegalPage {...termsAndConditions} />;
}
