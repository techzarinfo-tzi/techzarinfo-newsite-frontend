import { FeatureStackSection } from "@/components/cmms/CmmsAppDevelopment";

const ASSETS = "/product/Zaar/Ai-powerd";

// The CMMS page's stacked feature cards (FeatureStackSection: scroll-linked stack, glows, star
// bullets), with ZAAR's three features. Images are 2x WEBPs rendered from the supplied SVGs in the
// same folder (Schedule.svg, real-timereport.svg, Monitoring.svg), which each wrap a large PNG.
// Image boxes are the SVGs' sizes as fractions of the 1230 x 502 design card; like the CMMS
// artwork, the middle one is pre-cropped on its left edge and the last on its right, so those sit
// flush with the card edge.
const features = [
  {
    title: "SCHEDULING",
    text: "Dynamic scheduling of tasks, assignments, and appointments for field teams aimed at Optimal Project Planning",
    points: ["Task Assignment", "Job Scheduling", "Resource Planning", "Assignment Management"],
    image: {
      src: `${ASSETS}/scheduling.webp`,
      width: 1532,
      height: 1004,
      alt: "Field scheduling calendar with staff assignments, a task assignment form and a live field team route map",
      // 766 x 502: full card height, flush right
      box: "lg:right-0 lg:top-0 lg:w-[62.3%]",
    },
    outlined: true,
  },
  {
    title: "REAL-TIME REPORT",
    text: "Instant data capture and reporting directly from the field giving live updates and insights for timely decision-making.",
    points: ["Daily Progress Report", "Labour Report", "Inventory Report", "Equipment Report"],
    image: {
      src: `${ASSETS}/real-time-report.webp`,
      width: 1056,
      height: 958,
      alt: "Field report dashboard with recent site reports and a phone submitting a field report with photos",
      // 528 x 479: flush left, 23 from the top
      box: "lg:left-0 lg:top-[4.6%] lg:w-[42.9%]",
    },
    reverse: true,
  },
  {
    title: "MONITORING",
    text: "Real-time tracking of field operations provides Live visibility into project progress, utilization, and completion.",
    points: ["Tracking", "Surveillance", "Oversight", "Supervision"],
    image: {
      src: `${ASSETS}/monitoring.webp`,
      width: 1230,
      height: 1004,
      alt: "Field monitoring dashboard with a live team map, site camera, progress overview and team status",
      // 615 x 502: full card height, flush right
      box: "lg:right-0 lg:top-0 lg:w-[50%]",
    },
    outlined: true,
  },
];

export default function ZaarFeatures() {
  return (
    <FeatureStackSection
      guide="zaarFeatures"
      title="AI-Powered Best School Management Software"
      text="Simplify school administration with smart automation, streamlined student data, and better academic decision-making."
      features={features}
    />
  );
}
