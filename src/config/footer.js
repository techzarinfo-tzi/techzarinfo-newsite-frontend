import { productsMenu, servicesMenu } from "./navigation";

// The Services and Products columns list exactly what the navbar's Services and Products menus
// list (config/navigation.js), so the two always stay in sync.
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
    links: servicesMenu.groups.flatMap((g) => g.links),
  },
  {
    id: "products",
    title: "Products",
    links: productsMenu.items.map((item) => ({ label: item.name, href: item.href })),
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
