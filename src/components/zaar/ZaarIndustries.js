import { IndustriesSection } from "@/components/lms/LmsIndustries";

// The LMS page's industry flip cards (IndustriesSection: illustration on the front, blue summary
// on the back; hover, click or tap to flip), with the same eight industries and illustrations as
// the design, and field-reporting summaries on the back. Labels as the design breaks them.
const industries = [
  {
    name: "Information Technology (IT)",
    lines: ["Information", "Technology (IT)"],
    image: "IT.webp",
    back: "Log site visits, installations, and support tickets from the field, with live status for every technician.",
  },
  {
    name: "Online Training",
    lines: ["Online", "Training"],
    image: "trainning.webp",
    back: "Record on-site training sessions, attendance, and trainer feedback, and report outcomes in real time.",
  },
  {
    name: "Finance and Banking",
    lines: ["Finance and", "Banking"],
    image: "finance (2).webp",
    back: "Capture branch audits, field verifications, and collection visits with geo-tagged, audit-ready reports.",
  },
  {
    name: "Manufacturing and Engineering",
    lines: ["Manufacturing and", "Engineering"],
    image: "manufacture&eng.webp",
    back: "Report plant inspections, equipment checks, and safety observations instantly to keep production on track.",
  },
  {
    name: "Retail and support",
    lines: ["Retail and support"],
    image: "support.webp",
    back: "Track store visits, merchandising checks, and service calls with photo proof from every location.",
  },
  {
    name: "Telecommunications",
    lines: ["Telecommunications"],
    image: "telecomunication.webp",
    back: "Manage tower maintenance, installations, and outage reports from crews in the field, all in one place.",
  },
  {
    name: "Education",
    lines: ["Education"],
    image: "education.webp",
    back: "Monitor campus facilities, maintenance work, and inspection reports across schools and institutes.",
  },
  {
    name: "Consulting and Professional Services",
    lines: ["Consulting and", "Professional Services"],
    image: "consulting.webp",
    back: "Document client site visits, assessments, and deliverables with structured reports your team can share.",
  },
];

export default function ZaarIndustries() {
  return (
    <IndustriesSection
      guide="zaarIndustries"
      title="Field Service Reporting Solution Provider for Different Industries"
      text="We can Unlock the Potential of Field Services Reporting Software in multitude of domains and industries with our custom approach."
      assets="/product/LMS/industry/"
      industries={industries}
    />
  );
}
