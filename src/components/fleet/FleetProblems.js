import { Check, X } from "lucide-react";

// "Generic software doesn't fit" section: the five problems as pale-blue pills with a red cross on
// the left, the solution card (blue wash fading to white, check badge, copy at the bottom) on the
// right, stretched to the height of the list. One column below lg, the card under the list.
// Icons from Lucide (lucide.dev).
// Content defaults are the main fleet page's; other fleet pages (e.g. Malaysia) pass their own.
const PROBLEMS = [
  "Off-the-shelf tools force you to change your workflow",
  "No live visibility of vehicles, drivers and loads",
  "Manual trip sheets, billing and document handling",
  "Maintenance and permit expiries get missed",
  'Customers keep asking "where is my load?"',
];

const SOLUTION =
  "Techzarinfo develops fleet management systems and transport software that match your process, with a web dashboard for your office team and a fleet management app for drivers, managers and customers.";

export default function FleetProblems({
  title = <>Generic software doesn&apos;t fit how your fleet actually runs</>,
  problems = PROBLEMS,
  solutionTitle = "The solution",
  solution = SOLUTION,
}) {
  return (
    <section data-guide="fleetProblems" aria-labelledby="fleet-problems-title" className="bg-white px-4 section-y sm:px-6 lg:px-8">
      <h2
        id="fleet-problems-title"
        className="mx-auto max-w-[16em] text-center text-[28px] font-medium leading-[1.25] tracking-tight text-balance text-[#002461] sm:text-[34px] lg:text-[40px]"
      >
        {title}
      </h2>

      <div className="mx-auto mt-10 grid max-w-[880px] gap-5 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_316px] lg:gap-[52px]">
        <ul className="grid gap-2.5" aria-label="Common problems">
          {problems.map((problem) => (
            <li
              key={problem}
              className="flex items-center gap-4 rounded-xl border border-[#cfe2fb] bg-linear-to-b from-white to-[#eef5ff] px-3 py-2.5 text-[15px] leading-snug text-[#0d1f4d] sm:text-base"
            >
              <span aria-hidden="true" className="flex size-[30px] shrink-0 items-center justify-center rounded-full bg-[#fde4e4] text-[#e5484d]">
                <X className="size-4" strokeWidth={2} />
              </span>
              {problem}
            </li>
          ))}
        </ul>

        <div className="flex flex-col justify-between gap-8 rounded-[22px] border border-[#cfe2fb] bg-linear-to-b from-[#c4dfff] via-[#e3efff] to-white p-5 sm:p-6">
          <p className="flex items-center gap-3 text-[17px] font-medium text-[#0d1f4d]">
            <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#1559e0] text-white">
              <Check className="size-[18px]" strokeWidth={2.5} />
            </span>
            {solutionTitle}
          </p>
          <p className="text-[15px] leading-[1.4] text-[#0d1f4d] sm:text-base">{solution}</p>
        </div>
      </div>
    </section>
  );
}
