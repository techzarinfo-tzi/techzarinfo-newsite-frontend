import { CircleDollarSign, Headphones, Layers, Smartphone, Timer, Truck } from "lucide-react";
import HeroButton from "@/components/common/HeroButton";

// "How to choose the best transport management system": six checkpoints as pale-blue cards (navy
// gradient icon tile, title, one line of detail), two per row from sm, then the closing line and
// the site's navy product button, which scrolls to the page's own lead form (FleetCta). Soft blue glows sit at
// the left and right edges as in the design. Icons from Lucide.
const POINTS = [
  { icon: Truck, title: "Complete coverage", text: "Tracking, trips, billing and maintenance" },
  { icon: Layers, title: "Customization", text: "Customization and integrations as you grow" },
  { icon: Timer, title: "Accurate real-time", text: "Accurate real-time data and reliable alerts" },
  { icon: Smartphone, title: "Driver friendly Mobile App", text: "A simple mobile app that drivers will actually use" },
  { icon: Headphones, title: "Ongoing support", text: "Ongoing support and maintenance after launch" },
  { icon: CircleDollarSign, title: "Clear pricing", text: "Clear pricing and full ownership of your data" },
];

// title / intro / points default to the main fleet page's; other fleet pages pass their own.
export default function FleetChecklist({
  title = "How to choose the best transport management system",
  intro = "Comparing the best transport management systems or the best vehicle fleet management software? Check these",
  points = POINTS,
}) {
  return (
    <section
      data-guide="fleetChecklist"
      aria-labelledby="fleet-checklist-title"
      className="relative isolate overflow-hidden bg-white px-4 section-y sm:px-6 lg:px-8"
    >
      {/* Edge glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 22% 45% at 0% 45%, #cfe2ff 0%, transparent 70%), radial-gradient(ellipse 22% 45% at 100% 60%, #cfe2ff 0%, transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-[760px] text-center">
        <h2
          id="fleet-checklist-title"
          className="mx-auto max-w-[17em] text-[28px] font-medium leading-[1.2] tracking-tight text-balance text-[#002461] sm:text-[34px] lg:text-[40px]"
        >
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-[34em] text-[15px] leading-snug text-[#002461] sm:text-[17px]">
          {intro}
        </p>
      </div>

      <ul className="mx-auto mt-10 grid max-w-[880px] gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-8">
        {points.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="flex items-center gap-4 rounded-xl border border-[#cfe2fb] bg-[#eef5ff] p-2.5 pr-4 transition-[translate,box-shadow] duration-300 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[0_12px_28px_-18px_rgba(0,36,97,0.45)] motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="flex size-[58px] shrink-0 items-center justify-center rounded-lg bg-linear-to-b from-[#0b347f] to-[#0a57c9] text-white shadow-[0_8px_16px_-10px_rgba(11,52,127,0.8)]"
            >
              <Icon className="size-[26px]" strokeWidth={1.7} />
            </span>
            <span className="min-w-0 text-left">
              <span className="block text-[16px] font-medium leading-snug text-[#002461]">{title}</span>
              <span className="mt-1 block text-[14px] leading-snug text-[#4a5679]">{text}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-10 text-center sm:mt-12">
        <p className="text-[16px] font-semibold text-[#002461] sm:text-[17px]">We build every project around these six points</p>
        <div className="mt-5 flex justify-center">
          <HeroButton label="Get a Free Project Estimate" href="#fleet-enquiry" />
        </div>
      </div>
    </section>
  );
}
