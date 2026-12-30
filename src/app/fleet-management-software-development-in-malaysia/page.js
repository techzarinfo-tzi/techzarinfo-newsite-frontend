import {
  CarFront,
  ChartColumn,
  CircleAlert,
  Feather,
  FileText,
  Files,
  Fuel,
  GitFork,
  Handshake,
  LayoutPanelLeft,
  MapPin,
  MapPinned,
  Navigation,
  Palette,
  Plug,
  Route,
  Smartphone,
  Tag,
  TrendingUp,
  Truck,
  Users,
  Workflow,
} from "lucide-react";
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

const path = "/fleet-management-software-development-in-malaysia";

// Malaysia version of the fleet page: the same sections and design as
// /fleet-management-software-development, with this page's copy passed in. Sections the content
// doc gives no copy for (checklist points, process steps, audience cards, tech stack, enquiry form)
// keep the main page's.

const DESCRIPTION =
  "Bring your entire fleet operation under one digital platform. As a Fleet management software development company in Malaysia, Techzarinfo develops custom fleet management software & TMS solutions to help logistics businesses manage operations more efficiently.";

const PROBLEMS = [
  "Forced to change your business workflow to fit generic software?",
  "Struggling to track vehicles, drivers, trips, and loads in real time?",
  "Still wasting hours on manual trip sheets, billing, and paperwork?",
  "Missing vehicle maintenance schedules, permit renewals, and document deadlines?",
  'Receiving constant customer calls asking, "Where is my load?"',
];

const SOLUTION =
  "Techzarinfo offers custom fleet management solutions and transport management systems that fit your logistics business processes. You can manage your operations through a centralized web dashboard, with dedicated mobile apps for drivers, managers, and customers.";

const SERVICES = [
  {
    icon: <LayoutPanelLeft />,
    title: "Fleet Management System",
    text: "Our custom fleet management system can keep your entire fleet connected with centralized control over drivers, trips, fuel, expenses, and reports.",
  },
  {
    icon: <Route />,
    title: "Transport Management System (TMS) Development",
    text: "You can simplify trip scheduling, load allocation, customer coordination, freight billing, and driver settlements in our one connected TMS.",
  },
  {
    icon: <Navigation />,
    title: "Vehicle Tracking Software Development",
    text: "You can stay connected to every journey with real-time GPS tracking, route history, geofencing, and instant vehicle alerts.",
  },
  {
    icon: <Truck />,
    title: "Fleet Maintenance Management Software",
    text: "Our software can manage service schedules, monitor tyre and battery conditions, track insurance and permit deadlines, and maintain repair history for every vehicle.",
  },
  {
    icon: <Smartphone />,
    title: "Fleet Management App and Transport App Development",
    text: "As an experienced transport app development company in Malaysia, Techzarinfo creates Android and iOS mobile apps that help owners manage operations, drivers handle trips, managers monitor performance, and customers track deliveries.",
  },
  {
    icon: <CarFront />,
    title: "Vehicle Management System",
    text: "Our vehicle management system can help you to track vehicle usage, fuel and operating costs, documents, driver assignments, and earnings.",
  },
  {
    icon: <Plug />,
    title: "Integration",
    text: "Our logistics management platform integrates GPS and telematics devices, fuel sensors, accounting software, payment gateways, and e-way bill systems into one connected ecosystem.",
  },
  {
    icon: <Tag />,
    title: "White-Label Fleet Software",
    text: "We offer a ready-to-brand fleet management platform with your logo, business identity, and customized features.",
  },
];

const FEATURES = [
  { icon: MapPin, label: "Live Fleet Visibility" },
  { icon: Route, label: "AI Route Optimization" },
  { icon: MapPinned, label: "Live Delivery Tracking Links" },
  { icon: FileText, label: "Smart Invoice Automation" },
  { icon: Users, label: "User & Role Management Access" },
  { icon: Fuel, label: "Fuel Usage Monitoring" },
  { icon: ChartColumn, label: "Driver Performance Analytics" },
  { icon: Files, label: "Digital Fleet Documentation" },
  { icon: CircleAlert, label: "Customised Business Reports" },
];

const COMPARISON = [
  { icon: Workflow, feature: "Workflow", shelf: "Fit your business into the software", custom: "Software fits your workflow" },
  { icon: Feather, feature: "Features", shelf: "Pay for features you never use", custom: "Get features your fleet actually needs" },
  { icon: GitFork, feature: "Integrations", shelf: "Work with limited connections", custom: "Connect the tools you already use" },
  { icon: Palette, feature: "Branding", shelf: "Promote someone else's brand", custom: "Put your brand in the spotlight" },
  { icon: TrendingUp, feature: "Scalability", shelf: "Grow within fixed limits", custom: "Grow without software limitations" },
  { icon: Handshake, feature: "Ownership", shelf: "Rent the platform", custom: "Build a platform you control" },
];

const FAQ = [
  {
    q: "How can fleet management software help logistics companies in Malaysia?",
    a: "Fleet management software helps Malaysian logistics companies monitor vehicle locations, manage drivers, plan delivery routes and track daily transportation activities. It also helps businesses monitor fuel consumption, reduce operational costs, improve vehicle utilization and manage deliveries through a centralized platform.",
  },
  {
    q: "Can you develop custom fleet management software based on my business requirements?",
    a: "Yes. We develop custom fleet management software based on your transportation and logistics operations. Whether you manage a small fleet or hundreds of vehicles, we can build features such as GPS tracking, driver management, route optimization, vehicle maintenance, fuel monitoring and delivery management to match your business workflow.",
  },
  {
    q: "Can I track all my trucks and drivers in real time using fleet management software?",
    a: "Yes. Our custom fleet management solutions can integrate GPS tracking to help you monitor vehicle locations, driver activities, journey progress and delivery status in real time. You can view your fleet through a centralized dashboard and receive alerts about important vehicle activities.",
  },
  {
    q: "How much does it cost to develop custom fleet management software in Malaysia?",
    a: "The cost depends on your business requirements, number of vehicles, software features, integrations and platform requirements. A basic vehicle tracking solution may require a different investment compared to a complete fleet management platform with driver apps, route optimization, maintenance management and analytics. Contact our team for a customized development quotation.",
  },
  {
    q: "Can fleet management software integrate with existing GPS tracking devices and logistics systems?",
    a: "Yes. Our custom fleet management software can be integrated with your existing GPS tracking devices, telematics platforms, accounting software, ERP systems and other business applications through APIs. Integration depends on the availability and compatibility of the existing system.",
  },
];

export const metadata = withSeo({
  title: "Fleet Management Software Development Company in Malaysia",
  description:
    "As a fleet management software development company in Malaysia, we build custom solutions for vehicle tracking, driver management, route optimization etc.",
  keywords: [
    "fleet management software",
    "fleet management system",
    "fleet management solutions",
    "fleet maintenance tracking software",
    "fleet management software development company in malaysia",
    "fleet management software development services in Malaysia",
  ],
  alternates: {
    canonical: path,
  },
});

export default function FleetManagementSoftwareMalaysiaPage() {
  return (
    <RevealEach>
      <ProductHero
        guide="fleetHero"
        lines={[
          <>
            Fleet <span className="text-[#2e5aa8]">Management Software</span>
          </>,
          "for Logistics in Malaysia",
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
      <FleetProblems title="Stop Working Around Software. Make Software Work for You" problems={PROBLEMS} solution={SOLUTION} />
      <FleetServices heading={{ title: "Our Logistics Software Development Services in Malaysia" }} features={SERVICES} />
      <FleetFeatures title="Key Features in Our Fleet Management Software for Logistics Business in Malaysia" features={FEATURES} />
      <FleetComparison title="Why Choose Tailored Fleet Management Software?" rows={COMPARISON} />
      <FleetChecklist
        title="How to Choose the Best Transport Management System in Malaysia"
        intro="Looking for the best Transport Management System (TMS) or Fleet Management Software in Malaysia? Here are the key features to look for before choosing the right software for your logistics business in Malaysia."
      />
      <FleetProcess title="Our Transport & Fleet Management Software Development Process" />
      <FleetAudience
        title="Made for Every Player in the Logistics Business in Malaysia"
        subtitle="We are offering smarter solutions across the logistics ecosystem."
      />
      <FleetTech />
      <Faq items={FAQ} />
      <FleetCta />
    </RevealEach>
  );
}
