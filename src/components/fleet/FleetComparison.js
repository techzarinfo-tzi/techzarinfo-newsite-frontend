import { Check, Feather, GitFork, Handshake, Palette, TrendingUp, Workflow } from "lucide-react";

// "Why custom-built instead of off-the-shelf": a comparison table on a pale-blue panel. The
// Techzarinfo column has a blue tab heading that rises above the white rows, and its answers carry
// blue check badges. A real <table>, so screen readers read it as a comparison; below sm each row
// becomes its own small card with both answers labelled. Icons from Lucide.
const OFF_THE_SHELF = "Off-the-shelf software";
const CUSTOM = "Custom software by Techzarinfo";

const ROWS = [
  { icon: Workflow, feature: "Workflow", shelf: "You adapt to the software", custom: "Software adapts to you" },
  { icon: Feather, feature: "Features", shelf: "Fixed, with extras you don't need", custom: "Only what your fleet needs" },
  { icon: GitFork, feature: "Integrations", shelf: "Limited", custom: "Any system you already use" },
  { icon: Palette, feature: "Branding", shelf: "Vendor's brand", custom: "Your own brand" },
  { icon: TrendingUp, feature: "Scalability", shelf: "Plan limits", custom: "Grows with your fleet" },
  { icon: Handshake, feature: "Ownership", shelf: "Subscription", custom: "Your product and your data" },
];

// title / rows default to the main fleet page's; other fleet pages pass their own.
export default function FleetComparison({ title = "Why custom-built instead of off-the-shelf", rows = ROWS }) {
  return (
    <section
      data-guide="fleetComparison"
      aria-labelledby="fleet-comparison-title"
      className="bg-linear-to-b from-[#e3efff] via-[#f3f8ff] to-white px-4 section-y sm:px-6 lg:px-8"
    >
      <h2
        id="fleet-comparison-title"
        className="mx-auto max-w-[22em] text-center text-[28px] font-medium leading-[1.25] tracking-tight text-balance text-[#002461] sm:text-[34px] lg:text-[40px]"
      >
        {title}
      </h2>

      <div className="mx-auto mt-10 max-w-[960px] rounded-[24px] border border-[#bcd4f8] bg-linear-to-b from-[#c8dcfd] via-[#e4eeff] to-white/40 px-3 pt-6 pb-6 sm:mt-12 sm:px-12 sm:pt-8 sm:pb-12">
        <table className="w-full border-separate border-spacing-0 text-left max-sm:block">
          <caption className="sr-only">Off-the-shelf fleet software compared with custom software by Techzarinfo</caption>
          <thead className="max-sm:hidden">
            <tr>
              <td className="w-[34%]" />
              <th scope="col" className="w-[33%] pb-3 text-center text-[15px] font-medium text-[#0d1f4d]">
                {OFF_THE_SHELF}
              </th>
              <th
                scope="col"
                className="w-[33%] rounded-t-[10px] bg-linear-to-b from-[#2b73ff] to-[#1559e0] px-3 py-3.5 text-center text-[15px] font-medium text-white shadow-[0_-6px_18px_-8px_rgba(21,89,224,0.6)]"
              >
                {CUSTOM}
              </th>
            </tr>
          </thead>
          <tbody className="max-sm:grid max-sm:gap-3">
            {rows.map(({ icon: Icon, feature, shelf, custom }, i) => {
              const first = i === 0;
              const last = i === rows.length - 1;
              // Desktop: one white block with hairlines between rows, rounded at its outer corners
              // (the top-right stays square under the blue tab)
              const cell = `bg-white sm:border-b sm:border-[#e3ecfa] ${last ? "sm:border-b-0" : ""}`;
              return (
                <tr key={feature} className="max-sm:block max-sm:rounded-xl max-sm:bg-white max-sm:p-4 max-sm:shadow-[0_6px_18px_-14px_rgba(0,36,97,0.35)]">
                  <th
                    scope="row"
                    className={`${cell} font-normal sm:py-[11px] sm:pl-4 ${first ? "sm:rounded-tl-[10px]" : ""} ${last ? "sm:rounded-bl-[10px]" : ""} max-sm:block`}
                  >
                    <span className="flex items-center gap-2.5 text-[17px] text-[#0d1f4d] max-sm:font-medium">
                      <Icon aria-hidden="true" className="size-[17px] shrink-0 text-[#0d1f4d]" strokeWidth={1.8} />
                      {feature}
                    </span>
                  </th>
                  <td className={`${cell} text-[14px] text-[#30406b] sm:py-[11px] sm:pr-3 max-sm:mt-3 max-sm:block`}>
                    <span className="mb-0.5 block text-[12px] font-medium text-[#6b7aa1] sm:hidden">{OFF_THE_SHELF}</span>
                    {shelf}
                  </td>
                  <td className={`${cell} text-[14px] text-[#0d1f4d] sm:py-[11px] sm:pl-8 ${last ? "sm:rounded-br-[10px]" : ""} max-sm:mt-3 max-sm:block`}>
                    <span className="mb-0.5 block text-[12px] font-medium text-[#1559e0] sm:hidden">{CUSTOM}</span>
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true" className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#1559e0] text-white">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {custom}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
