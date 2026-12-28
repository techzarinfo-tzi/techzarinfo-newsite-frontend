import LegalPage from "@/components/legal/LegalPage";
import { privacyPolicy } from "@/config/legal";
import { withSeo } from "@/lib/seo";

export const metadata = withSeo({
  title: "Privacy Policy",
  description:
    "How TechZarInfo collects, uses and safeguards your personal information, including cookies, security and how to control your data.",
  alternates: {
    canonical: "/privacy-policy",
  },
});

export default function PrivacyPolicyPage() {
  return <LegalPage {...privacyPolicy} />;
}
