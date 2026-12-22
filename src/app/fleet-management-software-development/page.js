import ProductHero from "@/components/common/ProductHero";
import RevealEach from "@/components/common/RevealEach";
import FleetProblems from "@/components/fleet/FleetProblems";
import FleetServices from "@/components/fleet/FleetServices";
import FleetFeatures from "@/components/fleet/FleetFeatures";
import FleetComparison from "@/components/fleet/FleetComparison";
import FleetChecklist from "@/components/fleet/FleetChecklist";
import FleetProcess from "@/components/fleet/FleetProcess";
import FleetAudience from "@/components/fleet/FleetAudience";
import FleetTech from "@/components/fleet/FleetTech";
import Faq from "@/components/common/Faq";
import FleetCta from "@/components/fleet/FleetCta";
import { withSeo } from "@/lib/seo";
import { DEMO_URL } from "@/config/demo";

const path = "/fleet-management-software-development";

// FAQ: the shared accordion (common/Faq.js), as on the other pages, with this page's questions
const FAQ = [{
        q: "Do you offer fleet management software development services?",
        a: "Yes. We build custom fleet management systems, TMS systems, web applications and mobile apps for road logistics.",
    },
    {
        q: "What is the difference between a fleet management system and vehicle tracking software?",
        a: "Vehicle tracking software shows location and driving behaviour. A fleet management system adds maintenance, expenses, driver management, documents and reports.",
    },
    {
        q: "Can you integrate with our existing GPS devices?",
        a: "Yes, we integrate with most GPS and telematics devices and APIs.",
    },
    {
        q: "How long does development take?",
        a: "An MVP typically takes 8–12 weeks; larger systems take longer. We share a timeline after discovery.",
    },
    {
        q: "How much does fleet management software development cost?",
        a: "It depends on features, platforms and integrations. Share your requirements for a free estimate.",
    },
    {
        q: "Do you provide support after launch?",
        a: "Yes, we offer maintenance, updates and feature additions.",
    },
];

const DESCRIPTION =
    "Techzarinfo designs and builds custom web applications and mobile apps for trucking and transport companies, including vehicle tracking software, TMS systems and fleet apps built around your operations.";

export const metadata = withSeo({
    title: "Fleet Management Software Development Company",
    description: "Custom fleet management software with real-time vehicle tracking, trip planning, maintenance scheduling and fleet reports, built around your logistics operations.",
    keywords: [
        "fleet management software development",
        "fleet management software",
        "fleet management system",
        "vehicle tracking software",
        "fleet tracking app development",
        "logistics software development",
        "transport fleet management",
    ],
    alternates: {
        canonical: path,
    },
});

// Fleet management (logistics) page. Hero: the shared product hero (common/ProductHero.js), as on
// the ZAAR and Mobile App pages. The dashboard artwork (public/product/logestics/product-herp.svg)
// is cropped on its right side, so like the ZAAR hero it sits flush with the right edge of the
// screen and runs off it. "Management Software" takes the lighter blue.
export default function FleetManagementSoftwarePage() {
  return (
    <RevealEach>
      <ProductHero
        guide="fleetHero"
        lines={[
          <>
            Fleet <span className="text-[#2e5aa8]">Management Software</span>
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
          src: "/product/logestics/product-herp.svg",
          alt: "Techzarinfo Fleet dashboard with vehicle totals, a live trip route map and monthly trip stats",
          width: 723,
          height: 643,
          unoptimized: true,
        }}
        artClassName="ml-auto w-[min(96%,680px)] lg:absolute lg:top-[clamp(90px,14vw,210px)] lg:right-0 lg:ml-0 lg:w-[50vw]"
      />
      <FleetProblems />
      <FleetServices />
      <FleetFeatures />
      <FleetComparison />
      <FleetChecklist />
      <FleetProcess />
      <FleetAudience />
      <FleetTech />
      <Faq items={FAQ} />
      <FleetCta />
    </RevealEach>
  );
}
