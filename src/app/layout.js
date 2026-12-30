import { Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import GoogleTagManager from "@/components/common/GoogleTagManager";
import Navbar from "@/components/layout/Navbar";
import Testimonials from "@/components/layout/Testimonials";
import AiGuide from "@/components/layout/AiGuide";
import ChatWidget from "@/components/chatbot/ChatWidget";
import WhatsAppButton from "@/components/chatbot/WhatsAppButton";
import ContactUsSection from "@/components/layout/ContactUsSection";
import Footer from "@/components/layout/Footer";
import BottomBlur from "@/components/layout/BottomBlur";
import Reveal from "@/components/common/Reveal";
import HiddenOn from "@/components/common/HiddenOn";
import StructuredData from "@/components/common/StructuredData";

// Pages that skip the site-wide Testimonials and "How can we help you ?" sections
const FOOTER_ONLY_PAGES = ["/about", "/contact-us", "/transport-management-software"];
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  style: ["normal"],
});

// The italic is only used by the footer wordmark, so it isn't preloaded: it loads with the page's
// CSS instead of competing with the above-the-fold content.
const plusJakartaSansItalic = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans-italic",
  subsets: ["latin"],
  style: ["italic"],
  preload: false,
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  applicationName: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.images.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.social.twitter,
    creator: siteConfig.social.twitter,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.images.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Icons come from the app/ file conventions: favicon.ico, icon.png and apple-icon.png
  manifest: "/manifest.webmanifest",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export const viewport = {
  themeColor: siteConfig.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${plusJakartaSansItalic.variable} h-full antialiased`}
    >
      <head>
        <GoogleTagManager />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <StructuredData />
        <Navbar />
        {children}
        {/* The About Us and Contact Us pages end with the footer only */}
        <HiddenOn paths={FOOTER_ONLY_PAGES}>
          <Reveal>
            <Testimonials />
          </Reveal>
          <Reveal>
            <ContactUsSection />
          </Reveal>
        </HiddenOn>
        <Footer />
        <BottomBlur />
        <AiGuide />
        <WhatsAppButton />
        <ChatWidget />
      </body>
    </html>
  );
}
