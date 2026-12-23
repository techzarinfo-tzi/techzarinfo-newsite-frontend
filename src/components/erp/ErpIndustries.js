import { IndustriesSection } from "@/components/lms/LmsIndustries";

// "Solutions for Every Industry" on the ERP page: the LMS page's industry flip cards (same grid,
// hover/tap flip, blue reverse side and AI guide step), with the ERP industries. Six illustrations
// are the LMS page's; Real Estate and Construction live in /product/ERP/industry.
// TODO(content): the reverse-side summaries are drafts; replace with approved copy when available.
// TODO(assets): real-estate.webp and construction.webp were cut from the design screenshot as
// stand-ins; replace them with the full-resolution 290 x 290 illustrations.
const industries = [
  {
    name: "Information Technology (IT)",
    lines: ["Information", "Technology (IT)"],
    image: "LMS/industry/IT.webp",
    back: "Manage projects, resources, billing, and support in one ERP built for fast-moving IT teams.",
  },
  {
    name: "Online Training",
    lines: ["Online", "Training"],
    image: "LMS/industry/trainning.webp",
    back: "Run enrolments, batches, trainer schedules, fees, and certificates from a single connected system.",
  },
  {
    name: "Finance and Banking",
    lines: ["Finance and", "Banking"],
    image: "LMS/industry/finance (2).webp",
    back: "Keep accounts, approvals, and compliance in check with secure workflows and audit-ready records.",
  },
  {
    name: "Manufacturing and Engineering",
    lines: ["Manufacturing and", "Engineering"],
    image: "LMS/industry/manufacture&eng.webp",
    back: "Plan production, track inventory and materials, and control quality across every plant and shift.",
  },
  {
    name: "Retail and Support",
    lines: ["Retail and support"],
    image: "LMS/industry/support.webp",
    back: "Connect sales, stock, purchasing, and customer support so every store and channel stays in sync.",
  },
  {
    name: "Real Estate",
    lines: ["Real Estate"],
    image: "ERP/industry/real-estate.webp",
    back: "Track properties, leads, bookings, payments, and leases with clear visibility for every project.",
  },
  {
    name: "Construction",
    lines: ["Construction"],
    image: "ERP/industry/construction.webp",
    back: "Control site costs, materials, labour, and timelines with real-time updates from every project.",
  },
  {
    name: "Consulting and Professional Services",
    lines: ["Consulting and", "Professional Services"],
    image: "LMS/industry/consulting.webp",
    back: "Manage clients, timesheets, billing, and resources to deliver projects on time and on budget.",
  },
];

export default function ErpIndustries() {
  return (
    <IndustriesSection
      guide="erpIndustries"
      title="TZI ERP Solutions for Every Industry"
      text="Our ERP is flexible, designed to support the unique operations, workflows, and compliance needs of different industries"
      assets="/product/"
      industries={industries}
    />
  );
}
