import Image from "next/image";
import { ChartColumn, Crosshair, Layers, TrendingUp } from "lucide-react";
import { StarIcon } from "@/components/cmms/CmmsAppDevelopment";

const ASSETS = "/product/Zaar/schduled";

// Four benefit cards, two by two: a blue gradient icon tile, a two-line title and three points
// (the site's blue star bullets, as on the CMMS cards) on the left, the illustration on the right.
// Images are 2x WEBPs of the supplied artwork (the three SVGs each crop one shared illustration);
// `flush` artwork is cropped on its right edge in the design, so it sits against the card's edge.
// Icons from Lucide (lucide.dev).
const BENEFITS = [
  {
    icon: Layers,
    title: "Two Software for the Cost of One",
    points: [
      "Manage field operations with business-specific reports and dashboards",
      "Get data-driven insights for effective decision-making",
      "Automate and customize workflows per data insights",
    ],
    image: { src: `${ASSETS}/two-software.webp`, width: 586, height: 498, alt: "Map and report dashboard windows" },
  },
  {
    icon: Crosshair,
    title: "Customize Based on Priority",
    points: [
      "Prioritize based on key indicators and metrics",
      "Filter the data to gain valuable information",
      "Accelerate the decision-making process",
    ],
    image: { src: `${ASSETS}/customize.webp`, width: 295, height: 281, alt: "Priority filter with High, Medium and Low options" },
    flush: true,
  },
  {
    icon: ChartColumn,
    title: "Simplify Reportings",
    points: [
      "Integrate ZAAR with your current systems",
      "View and download updated reports",
      "Reduce administrative information-gathering time and effort",
    ],
    image: { src: `${ASSETS}/simplify.webp`, width: 612, height: 432, alt: "Stack of reports with a chart and a download button" },
  },
  {
    icon: TrendingUp,
    title: "Easy Access to Historical Trends",
    points: [
      "Better understanding of patterns driven by historical data",
      "Make smarter decisions by analyzing historical activity",
      "Use data to streamline field operations and gain efficiencies",
    ],
    image: { src: `${ASSETS}/easy-access.webp`, width: 612, height: 508, alt: "Trend chart marking past trends" },
    flush: true,
  },
];

// Layout: two columns from lg (cards ~535px, 24px apart), one column below. On phones the artwork
// moves under the text. Cards lift slightly on hover (pointer devices); the section rises in with
// the page's RevealEach like the others.
export default function ZaarBenefits() {
  return (
    <section data-guide="zaarBenefits" aria-label="Benefits of ZAAR" className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <ul className="mx-auto grid max-w-[1100px] grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
        {BENEFITS.map(({ icon: Icon, title, points, image, flush }) => (
          <li
            key={title}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#cfe2fb] bg-linear-to-br from-[#e6f2ff] via-[#f1f7ff] to-white shadow-[0_10px_30px_-18px_rgba(0,36,97,0.25)] transition-[translate,box-shadow] duration-300 sm:flex-row sm:items-center [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_18px_40px_-18px_rgba(0,36,97,0.35)] motion-reduce:transition-none"
          >
            <div className="relative z-10 flex-1 p-6 sm:py-7 sm:pr-2 sm:pl-7">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-b from-[#1e74ff] to-[#0b57d0] text-white shadow-[0_8px_18px_-8px_rgba(30,116,255,0.7)] transition-transform duration-300 group-hover:-translate-y-0.5"
                >
                  <Icon className="size-6" strokeWidth={2} />
                </span>
                <h3 className="max-w-[13rem] text-lg font-semibold leading-snug text-[#002461] lg:text-xl">{title}</h3>
              </div>
              <ul className="mt-5 grid gap-3">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-snug text-[#1d2f63]">
                    <span className="mt-px">
                      <StarIcon sizeClass="size-[18px]" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`relative mx-auto w-[min(66%,230px)] shrink-0 pb-6 sm:mx-0 sm:w-[44%] sm:pb-0 ${flush ? "sm:self-center sm:pr-0" : "sm:pr-5"}`}>
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 240px, (min-width: 640px) 44vw, 280px"
                className={`h-auto w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none ${flush ? "sm:origin-right" : ""}`}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
