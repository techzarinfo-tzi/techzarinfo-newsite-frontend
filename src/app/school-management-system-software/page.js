import SmsHero from "@/components/sms/SmsHero";
import SmsAiPowered from "@/components/sms/SmsAiPowered";
import SmsTailorMade from "@/components/sms/SmsTailorMade";
import SmsFeatures from "@/components/sms/SmsFeatures";
import SmsSingleStop from "@/components/sms/SmsSingleStop";
import SmsCustomized from "@/components/sms/SmsCustomized";
import SmsAdvantages from "@/components/sms/SmsAdvantages";
import SmsFaq from "@/components/sms/SmsFaq";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

// Linked from the Products menu (config/navigation.js)
const path = "/school-management-system-software";

export const metadata = withSeo({
  title: " School Management System Software | Techzarinfo ",
  description:
    " Simplify admissions, attendance, examinations, fee collection & parent communication with a school management system built for modern educational institutions.",
  keywords: [
    "School management system",
    "Best school management software",
    "Education management software",

  ],
  alternates: {
    canonical: path,
  },
});

export default function SchoolManagementSystemSoftwarePage() {
  return (
    <RevealEach>
      <SmsHero />
      <SmsAiPowered />
      <SmsTailorMade />
      <SmsFeatures />
      <SmsSingleStop />
      <SmsCustomized />
      <SmsAdvantages />
      <SmsFaq />
    </RevealEach>
  );
}
