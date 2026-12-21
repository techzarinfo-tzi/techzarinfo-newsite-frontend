import { RoadmapSection } from "@/components/blockchain/BlockchainRoadmap";

// The Blockchain page's roadmap (same S-curve, nodes, numerals, draw-in animation and mobile
// timeline), with the CRM development steps, top to bottom. The icons are the Blockchain steps' icons
// in the same positions (meeting, target, laptop, search, globe, headset), which fit these steps.
const steps = [
  {
    title: "Workflow Discovery",
    text: "We study how your sales, service and marketing teams work, and map your business workflow and goals.",
  },
  {
    title: "CRM Planning",
    text: "We plan the modules, pipelines, user roles and integrations your CRM needs around your goals.",
  },
  {
    title: "Configuration & Customization",
    text: "We configure and customize your CRM, from lead stages and dashboards to automations and integrations.",
  },
  {
    title: "Testing",
    text: "We test every workflow, permission and integration so your data stays secure and accurate.",
  },
  {
    title: "Launch",
    text: "We migrate your data, launch your CRM and train your team to use it confidently from day one.",
  },
  {
    title: "Support",
    text: "After the launch, we provide ongoing support, updates and enhancements as your business grows.",
  },
];

export default function CrmProcess() {
  return (
    <RoadmapSection
      guide="crmProcess"
      title="Our CRM Development Process"
      text={
        <>
          From understanding your business workflow to configuring, customizing, and launching your CRM,
          TZI follows a structured process built around your goals.
        </>
      }
      content={steps}
    />
  );
}
