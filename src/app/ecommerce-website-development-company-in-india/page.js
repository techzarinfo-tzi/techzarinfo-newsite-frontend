import EcommerceHero from "@/components/ecommerce/EcommerceHero";
import EcommerceServices from "@/components/ecommerce/EcommerceServices";
import EcommerceOfferings from "@/components/ecommerce/EcommerceOfferings";
import ServicesOfferingsTransition from "@/components/ecommerce/ServicesOfferingsTransition";
import EcommerceSolutions from "@/components/ecommerce/EcommerceSolutions";
import EcommerceProcess from "@/components/ecommerce/EcommerceProcess";
import EcommerceWhyChoose from "@/components/ecommerce/EcommerceWhyChoose";
import EcommerceIndustries from "@/components/ecommerce/EcommerceIndustries";
import EcommerceCta from "@/components/ecommerce/EcommerceCta";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

const path = "/ecommerce-website-development-company-in-india";

export const metadata = withSeo({
  title: "E-commerce Development Company in India | Techzarinfo ",
  description:
    " Build a feature-rich online store with Techzarinfo, a trusted e-commerce development company in India. Get custom solutions that drive sales & business growth. ",
  keywords: [
    " Ecommerce website development company",
    "Ecommerce website development services",
    "Ecommerce development solutions",

  ],
  alternates: {
    canonical: path,
  },       
});

export default function EcommerceWebsiteDevelopmentPage() {
  return (
    <RevealEach>
      <EcommerceHero />
      <ServicesOfferingsTransition services={<EcommerceServices />} offerings={<EcommerceOfferings />} />
      <EcommerceSolutions />
      <EcommerceProcess />
      <EcommerceWhyChoose />
      <EcommerceIndustries />
      <EcommerceCta />
    </RevealEach>
  );
}
