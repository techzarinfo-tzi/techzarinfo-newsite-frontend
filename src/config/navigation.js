export const navLinks = [
  { label: "About", href: "/about", menu: "about" },
  { label: "Industries", href: "/industries" },
  { label: "Services", href: "/services", menu: "services" },
  { label: "Products", href: "/products", menu: "products" },
  { label: "Hire a Developer", href: "/hire-a-developer" },
  { label: "Blogs", href: "/blogs" },
];

// Dropdown under "Services". Hrefs reuse the existing service pages and the
// URLs already published in the footer (src/config/footer.js).
export const servicesMenu = {
  title: "Services",
  tagline: "Custom development, Consulting and Marketing Services",
  groups: [
    {
      id: "blockchain",
      title: "Blockchain & Crypto",
      links: [
        { label: "Blockchain Development", href: "/blockchain-app-development-services" },
        { label: "Crypto Exchange Development", href: "/cryptocurrency-exchange-development-company" },
      ],
    },
    {
      id: "software",
      title: "Software Development",
      links: [
        { label: "Website Development", href: "/web-development-company-in-chennai" },
        { label: "Mobile App Development", href: "/mobile-app-development-company" },
        { label: "E-commerce Development", href: "/ecommerce-website-development-company-in-india" },
      ],
    },
    {
      id: "ai",
      title: "AI & Digital Transformation",
      links: [
        { label: "AI App Development", href: "/artificial-intelligence" },
        { label: "Fintech Development", href: "/smart-digital-banking-solution" },
      ],
    },
    {
      id: "marketing",
      title: "Marketing Solution",
      links: [{ label: "Digital Marketing Services", href: "/digital-marketing-services" }],
    },
  ],
};

// Dropdown under "About". Culture/Careers hrefs match the footer (src/config/footer.js).
export const aboutMenu = {
  title: "About",
  tagline: "Get to know the people and purpose behind Techzar",
  items: [
    { name: "About Us", description: "Our story, mission and expertise", href: "/about" },
    { name: "Culture", description: "How we work, learn and grow together", href: "/culture" },
    { name: "Career", description: "Build your career with us", href: "/careers" },
  ],
};

export const productsMenu = {
  title: "Products",
  tagline: "Ready made & Customizable Business Software Products",
  items: [
    { name: "LMS", description: "Learning Management System", href: "/corporate-learning-management-system" },
    { name: "ERP", description: "Enterprise Resource Planning", href: "/erp-software-development" },
    { name: "CRM", description: "Customer Relationship Management", href: "/custom-crm-solutions" },
    { name: "CMMS", description: "Computerized Maintenance Management", href: "/cmms-application" },
    { name: "SMS", description: "Student Management System", href: "/school-management-system-software" },
    { name: "ZAAR", description: "Field Reporting Solution", href: "/field-reporting-app-development" },
    { name: "Logistics", description: "Fleet Management Software", href: "/fleet-management-software-development" },
  ],
};

export default navLinks;
