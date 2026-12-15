import { inter } from "./fonts";

// Trust strip under the hero: five figures in a centered row (wraps on small screens)
const STATS = [
  { value: "15+", label: "Years" },
  { value: "900+", label: "Projects" },
  { value: "400+", label: "Clients" },
  { value: "15+", label: "Countries" },
  { value: "9001-2015", label: "ISO Certified" },
];

export default function LogisticsStats() {
  return (
    <section aria-label="Techzarinfo in numbers" className={`${inter.className} bg-[#f4f2ee]`}>
      <dl className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-[clamp(32px,7.88vw,113.467px)] gap-y-8 px-5 py-12 text-center leading-normal text-[#0a0d12] lg:h-[214px] lg:py-0">
        {STATS.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse items-center whitespace-nowrap">
            <dt className="text-[20px] sm:text-[26.285px]">{label}</dt>
            <dd className="text-[26px] font-semibold sm:text-[33.295px]">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
