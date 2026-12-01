import { FeatureStackSection } from "@/components/cmms/CmmsAppDevelopment";

const ASSETS = "/service/digital-marketing/grow-line";

// The CMMS page's scroll-stacked feature cards (same cards, glows, bullets and stacking), with the
// digital marketing services and artwork. Four cards alternating as in the design: artwork left
// (mirrored, no outline) on SEO and Meta Ads, artwork right (outlined) on Google Ads and Social Media.
// Each artwork is a 628 x 647 dashboard panel, set ~36% of the card wide, inset from its side and
// vertically centred so it fits the 502px card height.
const features = [
  {
    title: "Search Engine Optimization (SEO)",
    text: "As a SEO company in India we help businesses improve search visibility, rank for high-intent keywords and build long-term organic lead flow through  SEO services.",
    points: ["Rank #1 on Google", "Generate Quality Leads", "Increase Conversions"],
    image: {
      src: `${ASSETS}/seo.png`,
      width: 628,
      height: 647,
      alt: "SEO dashboard with clicks, impressions, CTR, an organic traffic chart and keyword rankings",
      box: "lg:left-[4%] lg:top-1/2 lg:w-[36%] lg:-translate-y-1/2",
    },
    reverse: true,
  },
  {
    title: "Google Ads",
    text: "As a leading PPC service provider in India include search-focused Google Ads campaigns built to generate qualified enquiries, reduce wasted spend and improve return on ad spend.",
    points: [
      "Lead-focused Google Ads campaigns",
      "Better targeting, messaging and landing page alignment",
      "Ongoing ROI optimization for businesses",
    ],
    image: {
      src: `${ASSETS}/google-ads.png`,
      width: 628,
      height: 647,
      alt: "Google Ads dashboard with clicks, conversions, cost per click, campaign results and spend overview",
      box: "lg:right-[4%] lg:top-1/2 lg:w-[36%] lg:-translate-y-1/2",
    },
    outlined: true,
  },
  {
    title: "Social Media Marketing",
    text: "As a top social media marketing agency in India, we run Facebook, Instagram, and YouTube Ads to reach targeted audiences, generate qualified leads, and increase conversions.",
    points: ["Reach, retargeting and lead generation", "Sharper audience targeting", "Creative + performance optimization"],
    image: {
      src: `${ASSETS}/mneta-ads.png`,
      width: 628,
      height: 647,
      alt: "Meta Ads dashboard with reach, link clicks, conversions, campaign performance and spend overview",
      box: "lg:left-[4%] lg:top-1/2 lg:w-[36%] lg:-translate-y-1/2",
    },
    reverse: true,
  },
  {
    title: "Social Media Optimization   ",
    text: "We help businesses build a stronger online presence with social media strategies focused on visibility, brand trust and consistent digital growth.",
    points: ["Content strategy for business growth", "Consistent brand visibility", "Creative support for engagement"],
    image: {
      src: `${ASSETS}/social-media.png`,
      width: 628,
      height: 647,
      alt: "Social media dashboard with reach, platform performance, engagement rate, posts and new followers",
      box: "lg:right-[4%] lg:top-1/2 lg:w-[36%] lg:-translate-y-1/2",
    },
    outlined: true,
  },
];

export default function MarketingGrowOnline() {
  return (
    <FeatureStackSection
      guide="marketingGrowOnline"
      title="Our Digital Marketing Services in India"
      text="From SEO and Google Ads to social media marketing, our digital marketing services in Chennai are designed to help businesses attract the right audience, generate enquiries and grow with clarity."
      features={features}
    />
  );
}
