import ContactPageSection from "@/components/contact/ContactPageSection";
import RevealEach from "@/components/common/RevealEach";
import { withSeo } from "@/lib/seo";

const path = "/contact-us";

export const metadata = withSeo({
  title: "Contact Us – Get a Free Quote",
  description:
    "Tell us about your software, AI, app or blockchain project. Get a free quote from TechZar's teams in India, the UK, USA, Middle East, Africa and Malaysia.",
  keywords: [
    "contact TechZar",
    "Techzarinfo contact",
    "software development quote",
    "free software consultation",
    "IT company in Chennai contact",
    "hire a software development company",
  ],
  alternates: {
    canonical: path,
  },
});

// The site-wide "How can we help you ?" section is left off this page (ContactUsSection.js): the
// same form is part of the page itself.
export default function ContactPage() {
  return (
    <RevealEach>
      <ContactPageSection />
    </RevealEach>
  );
}
