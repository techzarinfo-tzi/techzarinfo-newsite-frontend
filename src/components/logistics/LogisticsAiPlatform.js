/* eslint-disable @next/next/no-img-element -- small static SVG icons and decorations (raster images use next/image) */
import Image from "next/image";
import SectionHeader from "./SectionHeader";

// Two features per row; the last row holds one (it keeps half the width, as in the design)
const FEATURE_ROWS = [
  [
    {
      title: "AI Route Optimization",
      text: "Your drivers can identify the fastest and most flexible delivery routes by analysing traffic, weather, and road conditions.",
    },
    {
      title: "Predictive Delivery Analytics",
      text: "Your team can predict delivery times, identify potential delays, and improve shipment planning.",
    },
  ],
  [
    {
      title: "AI Logistics Chatbot",
      text: "Automate customer support with instant shipment updates, order tracking, and intelligent responses.",
    },
    {
      title: "AI Demand Forecasting",
      text: "Predict future shipment demand and optimize vehicle availability, warehouse inventory, and resource allocation.",
    },
  ],
  [
    {
      title: "Automated Document Processing",
      text: "Automatically extract, verify, and organize logistics documents using AI technology.",
    },
  ],
];

// One numbered feature under a top rule. The first ("active") one has an orange rule and glow.
function Feature({ number, title, text, active }) {
  return (
    <div className={`relative flex min-w-0 flex-col gap-[14px] overflow-hidden border-t pt-[24px] ${active ? "border-[#fc8153]" : "border-[#d6d2c9]"}`}>
      <p className="text-[13px] leading-normal font-medium tracking-[0.52px] text-[#ff5b1f]">{String(number).padStart(2, "0")}</p>
      <h3 className="text-[20px] leading-normal font-medium tracking-[-0.33px] text-[#0a0d12] sm:text-[22px]">{title}</h3>
      <p className="text-[16px] leading-[1.55] text-[#5b6270]">{text}</p>
      {active && (
        <img
          src="/logistics/feature-glow.svg"
          alt=""
          aria-hidden="true"
          width="447.231"
          height="280.385"
          className="pointer-events-none absolute top-[-162.85px] left-[-47.6px] max-w-none"
        />
      )}
    </div>
  );
}

export default function LogisticsAiPlatform() {
  return (
    <section className="bg-[#f4f2ee]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[48px] px-5 pt-[72px] pb-[72px] sm:px-8 lg:gap-[80px] lg:pt-[120px] lg:pb-[115px] xl:px-[80px]">
        <SectionHeader
          eyebrow="AI Logistics Platform"
          title="Build Your Next-Gen AI Logistics Platform"
          titleWidth={660}
          descriptionWidth={420}
          description="Our AI-driven logistics application helps your businesses make smarter decisions, optimize resources, and deliver better customer experiences."
        />

        <div className="flex flex-col gap-[48px] lg:flex-row lg:gap-[64px]">
          <div className="relative aspect-[520/720] w-full shrink-0 overflow-hidden rounded-[6px] sm:max-w-[520px] lg:h-[720px] lg:w-[520px]">
            <Image
              src="/logistics/distribution-yard.png"
              alt="Aerial view of a distribution yard with trucks parked at the loading docks"
              fill
              sizes="(min-width: 640px) 520px, 100vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-[#0a0d1200] from-55% to-[#0a0d128c]" />
            <img
              src="/logistics/route-overlay.svg"
              alt=""
              aria-hidden="true"
              width="520"
              height="720"
              className="absolute inset-0 h-full w-full"
            />
            <p className="absolute bottom-[28px] left-[28px] flex items-center gap-[10px] text-[14px] leading-normal font-medium text-white">
              <img src="/logistics/dot.svg" alt="" aria-hidden="true" width="8" height="8" />
              AI Route Optimization
            </p>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-[40px] lg:h-[720px] lg:justify-between lg:gap-0">
            {FEATURE_ROWS.map((row, r) => (
              <div key={r} className="grid gap-[40px] sm:grid-cols-2 sm:gap-[48px]">
                {row.map((feature, i) => {
                  const number = r * 2 + i + 1;
                  return <Feature key={feature.title} number={number} active={number === 1} {...feature} />;
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
