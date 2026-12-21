const slug = (label) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// A plain label links to `${base}/${slug(label)}`; a { label, href } entry links to its own page
const toLinks = (base, labels) =>
  labels.map((entry) => (typeof entry === "string" ? { label: entry, href: `${base}/${slug(entry)}` } : entry));

export const footerColumns = [
  {
    id: "quick",
    title: "Quick Links",
    links: [
      { label: "Culture", href: "/culture" },
      { label: "Blogs", href: "/blogs" },
      { label: "Industries", href: "/industries" },
      { label: "Careers", href: "/careers" },
      { label: "Contact us", href: "/contact-us" },
    ],
  },
  {
    id: "services",
    title: "Services",
    links: toLinks("/services", [
      "Contract Staffing",
      "Mobile App Development",
      "Web Application Development",
      "Digital Marketing Services",
      "Robotics Process Automation",
      // Same names and pages as the navbar's Services menu (config/navigation.js)
      { label: "AI App Development", href: "/artificial-intelligence" },
      "Internet Of Things",
      { label: "Fintech Development", href: "/smart-digital-banking-solution" },
      "Enterprises Software Solutions",
      "Engineering Business Automation",
    ]),
  },
  {
    id: "products",
    title: "Products & Services",
    links: toLinks("/products", [
      "FIELD REPORT",
      "LMS",
      "CMMS",
      "SMS",
      "SaaS App Development",
      "E-Com App Development",
      "Smart ERP Solutions",
      "Custom CRM Solutions",
      "Blockchain Development Services",
      "Crypto Currency Exchange Development",
    ]),
  },
];

export const footerContact = {
  phones: [
    { label: "UK", display: "+44-1223790170", tel: "+441223790170" },
    { label: "IND", display: "+91-9952885799", tel: "+919952885799" },
  ],
  emails: ["sales@techzarinfo.com", "career@techzarinfo.com"],
};

export const footerSocial = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/techzarinfo" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/techzarinfo" },
  { id: "x", label: "X", href: "https://x.com/techzarinfo" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@techzarinfo" },
];

export const footerLegal = [
  { label: "Terms and Condition", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];
