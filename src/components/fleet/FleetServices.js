import { CarFront, LayoutPanelLeft, Navigation, Plug, Route, Smartphone, Tag, Truck } from "lucide-react";
import FeatureDriveSection from "@/components/common/FeatureDriveSection";

// The fleet page's eight services, on the shared tilted-cards row that drives sideways as you
// scroll (common/FeatureDriveSection.js, first built for the LMS page), with its centred heading
// and intro. Icons from Lucide; the first four follow the design.
const SERVICES = {
  heading: {
    title: "Logistics Software Development Services",
    text: (
      <>
        We are a logistics app development company focused on road transport only.
        Whatever you need, we build it as a web application, a mobile app, or both.
      </>
    ),
  },
  features: [
    {
      icon: <LayoutPanelLeft />,
      title: "Fleet Management Software Development",
      text: "Custom fleet management system development covering vehicles, drivers, trips, fuel, expenses and reports in one dashboard.",
    },
    {
      icon: <Route />,
      title: "Transport Management System (TMS) Development",
      text: "Transport management software for trip planning, load assignment, customer management, freight billing and driver settlements.",
    },
    {
      icon: <Navigation />,
      title: "Vehicle Tracking Software Development",
      text: "Live GPS tracking, route history, geofencing, speed and ignition alerts, integrated with your GPS devices and telematics.",
    },
    {
      icon: <Truck />,
      title: "Fleet Maintenance Management Software",
      text: "Service schedules, tyre and battery tracking, insurance and permit reminders, and repair history per vehicle.",
    },
    {
      icon: <Smartphone />,
      title: "Fleet Management App and Transport App Development",
      text: "A fleet management application for Android and iOS: driver apps, owner and manager apps, customer tracking apps and dispatcher dashboards. We are an experienced transport app development company.",
    },
    {
      icon: <CarFront />,
      title: "Vehicle Management System",
      text: "One record per vehicle with documents, expenses, mileage, profitability and driver assignment.",
    },
    {
      icon: <Plug />,
      title: "Integrations",
      text: "GPS and telematics devices, fuel sensors, ERP, accounting, payment gateways and e-way bill systems.",
    },
    {
      icon: <Tag />,
      title: "White-Label Fleet Software",
      text: "Ready-to-brand fleet management software for resellers and GPS providers.",
    },
  ],
};

// heading / features default to the main fleet page's; other fleet pages pass their own.
export default function FleetServices({ heading = SERVICES.heading, features = SERVICES.features }) {
  return <FeatureDriveSection heading={heading} features={features} guide="fleetServices" label="Logistics software development services" />;
}
