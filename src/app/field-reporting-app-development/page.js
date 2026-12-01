import ProductHero from "@/components/common/ProductHero";
import RevealEach from "@/components/common/RevealEach";
import ZaarFeatures from "@/components/zaar/ZaarFeatures";
import ZaarTailorMade from "@/components/zaar/ZaarTailorMade";
import ZaarBenefits from "@/components/zaar/ZaarBenefits";
import ZaarOperations from "@/components/zaar/ZaarOperations";
import ZaarTools from "@/components/zaar/ZaarTools";
import ZaarIndustries from "@/components/zaar/ZaarIndustries";
import ZaarAdvantages from "@/components/zaar/ZaarAdvantages";
import { withSeo } from "@/lib/seo";
import { DEMO_URL } from "@/config/demo";

const path = "/field-reporting-app-development";

const DESCRIPTION =
  "Streamline field operations with custom field reporting app development solutions designed to simplify daily reports, track on-site activities, monitor workforce productivity, and improve communication between field teams and office staff. From construction projects to service operations, build a solution that fits your business workflows";

export const metadata = withSeo({
  title: "Field Reporting App Development Company",
  description:
    "Custom field reporting apps that simplify daily reports, track on-site activity and team locations, and connect your field staff with the office in real time.",
  keywords: [
    "field reporting app development",
    "field reporting software",
    "field service app development",
    "field force management app",
    "workforce tracking app",
    "daily reporting app",
    "field sales reporting app",
  ],
  alternates: {
    canonical: path,
  },
});

// ZAAR (Products menu). Hero: the shared product hero (common/ProductHero.js), as on the Web and
// Mobile App pages. Per the design the dashboard artwork (public/product/Zaar/Hero.png, which has
// a transparent margin with a soft torn edge top and bottom) runs off the right edge: its card
// starts ~52vw in and ~16vw down, so the image box is 50vw wide, flush right, 14vw from the top.
// "Reporting App" takes the lighter blue.
export default function FieldReportingAppPage() {
  return (
    <RevealEach>
      <ProductHero
        guide="zaarHero"
        lines={[
          <>
            Field <span className="text-[#2e5aa8]">Reporting App</span>
          </>,
          "Development Company",
        ]}
        description={DESCRIPTION}
        descriptionClassName="lg:max-w-[min(36vw,620px)]"
        buttons={[
          { label: "Get a Free Quote", href: "/contact-us" },
          { label: "Book a Free Consultation", href: DEMO_URL, variant: "secondary" },
        ]}
        image={{
          src: "/product/Zaar/Hero.png",
          alt: "FieldPro field reporting dashboard with report totals, a live team location map and recent field reports",
          width: 1438,
          height: 1294,
        }}
        artClassName="ml-auto w-[min(96%,680px)] lg:absolute lg:top-[clamp(90px,14vw,210px)] lg:right-0 lg:ml-0 lg:w-[50vw]"
      />
      <ZaarFeatures />
      <ZaarTailorMade />
      <ZaarBenefits />
      <ZaarOperations />
      <ZaarTools />
      <ZaarIndustries />
      <ZaarAdvantages />
    </RevealEach>
  );
}
