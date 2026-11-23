import { ServicesFan } from "@/components/erp/ErpServices";

// The ERP services fan, as reused on the Crypto page (same five cards, tilts, colours, hover/tap
// fan-out and mobile stack), with the five advantages of field service reporting software from
// the design, left to right. Icons are ServicesFan's names, in the design's order: layers, gear,
// person with a star, bar chart, ID card.
const advantages = [
  {
    icon: "custom",
    title: "Enhanced Productivity And Efficiency",
    text: "Streamline your field operations and optimize resource allocation, resulting in improved productivity and operational efficiency.",
  },
  {
    icon: "smes",
    title: "Cost Reduction and Resource Optimization",
    text: "Optimize costs by effectively managing resources, minimizing idle time, reducing paperwork, and maximizing the utilization of field personnel and assets",
  },
  {
    icon: "communication",
    title: "Data-Driven Decision Making",
    text: "Utilize comprehensive data analytics features to derive actionable insights and strategic planning.",
  },
  {
    icon: "learningEcosystem",
    title: "Real-Time Visibility and Tracking",
    text: "Gain real-time insights into field activities, allowing for better monitoring, scheduling, and quicker response to changes or urgent requests.",
  },
  {
    icon: "personalized",
    title: "Improved Customer Experience",
    text: "Enhance customer satisfaction by enabling prompt and accurate service delivery, ensuring higher levels of customer engagement and loyalty.",
  },
];

export default function ZaarAdvantages() {
  return (
    <ServicesFan
      guide="zaarAdvantages"
      title="Advantages of Implementing Field Service Reporting Software"
      titleWidth="max-w-[620px]"
      services={advantages}
    />
  );
}
