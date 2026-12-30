import { RoadmapSection } from "@/components/blockchain/BlockchainRoadmap";

// The Blockchain page's roadmap (same S-curve, nodes, numerals, draw-in animation and mobile
// timeline, also used on the CRM page), with the fleet software development steps, top to bottom.
// The icons are the Blockchain steps' icons in the same positions (meeting, target, laptop, search,
// globe, headset), as in this page's design.
const steps = [
  {
    title: "Discovery",
    text: "Understand your fleet, routes, workflows and pain points.",
  },
  {
    title: "Design",
    text: "Wireframes and UI/UX for web and mobile.",
  },
  {
    title: "Development",
    text: "Agile sprints with regular demos.",
  },
  {
    title: "Testing",
    text: "Functional, performance and device testing.",
  },
  {
    title: "Launch",
    text: "Deployment, training and data migration.",
  },
  {
    title: "Support",
    text: "After the launch, we provide ongoing support and optimization to keep running smoothly.",
  },
];

// title / steps default to the main fleet page's; other fleet pages pass their own.
export default function FleetProcess({ title = "Our development process", content = steps }) {
  return <RoadmapSection guide="fleetProcess" title={title} content={content} />;
}
