import SectionHeader from "./SectionHeader";
import ProductCard from "./ProductCard";

const MOBILE_APPS = "/mobile-app-development-company";

// Products link to their own page where the site has one, else to mobile app development
const PRODUCTS = [
  {
    label: "LMS",
    href: "/corporate-learning-management-system",
    image: { src: "/logistics/product-lms.png", width: 928, height: 1152 },
    alt: "Learning management system dashboard on a laptop",
  },
  {
    label: "CRM",
    href: "/custom-crm-solutions",
    image: { src: "/logistics/product-crm.png", width: 1290, height: 1219 },
    alt: "CRM dashboard with a sales funnel on a tablet",
  },
  {
    label: "E Commerce",
    href: "/ecommerce-website-development-company-in-india",
    image: { src: "/logistics/product-ecommerce.png", width: 1122, height: 1402 },
    alt: "Online store product page on a laptop",
  },
  {
    label: "AI App",
    href: "/artificial-intelligence",
    image: { src: "/logistics/product-ai.png", width: 485, height: 526 },
    alt: "AI assistant chat app on a phone",
  },
  {
    label: "Booking App",
    href: MOBILE_APPS,
    image: { src: "/logistics/product-booking.png", width: 1207, height: 1303 },
    alt: "Flight booking app on a phone",
    crop: { width: "100%", height: "112.11%", left: "-0.09%", top: "0.03%" },
  },
  {
    label: "Social Media",
    href: MOBILE_APPS,
    image: { src: "/logistics/product-social.png", width: 1254, height: 1254 },
    alt: "Social media app screens on three phones",
  },
  {
    label: "Car Wash",
    href: MOBILE_APPS,
    image: { src: "/logistics/product-carwash.png", width: 1122, height: 1402 },
    alt: "Car wash booking app on a phone",
    crop: { width: "100%", height: "129.76%", left: "0", top: "0.04%" },
  },
  {
    label: "Cab Booking",
    href: MOBILE_APPS,
    image: { src: "/logistics/product-cab.png", width: 1122, height: 1402 },
    alt: "Cab booking app on a phone",
    crop: { width: "100%", height: "129.76%", left: "0.04%", top: "-7.77%" },
  },
  {
    label: "Food Delivery",
    href: MOBILE_APPS,
    image: { src: "/logistics/product-food.png", width: 1086, height: 1448 },
    alt: "Food delivery app on a phone",
    crop: { width: "100%", height: "138.46%", left: "-0.03%", top: "-6.86%" },
  },
];

export default function LogisticsProducts() {
  return (
    <section className="bg-[#f4f2ee]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[48px] px-5 pt-[56px] pb-[48px] sm:px-8 lg:gap-[72px] lg:pt-[74px] lg:pb-[11px] xl:px-[80px]">
        <SectionHeader
          eyebrow="What We Can Build"
          title="Explore More Products We Can Build for You"
          titleWidth={700}
          descriptionWidth={340}
          description="Here is the Custom Apps, We Built Around Your Business"
        />
        <ul className="grid gap-x-[28px] gap-y-[48px] sm:grid-cols-2 lg:grid-cols-3 lg:pt-[82px] lg:pb-[78px] xl:pr-[31px] xl:pl-[29px]">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.label} {...product} />
          ))}
        </ul>
      </div>
    </section>
  );
}
