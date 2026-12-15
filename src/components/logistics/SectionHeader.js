// Section headings for the logistics page: an orange uppercase eyebrow over a large title.
// "split" puts the description on the right, bottom-aligned (stacks below lg); "center" is the
// centered variant used on the dark sections.

export function Eyebrow({ children }) {
  return <p className="text-[13px] leading-normal font-medium tracking-[1.82px] text-[#ff5b1f] uppercase">{children}</p>;
}

const titleClass = "text-[34px] leading-[1.04] font-medium tracking-[-0.03em] text-balance sm:text-[44px] xl:text-[56px]";

export default function SectionHeader({ eyebrow, title, description, align = "split", titleWidth, descriptionWidth, tone = "light" }) {
  const titleColor = tone === "dark" ? "text-white" : "text-[#0a0d12]";

  if (align === "center") {
    return (
      <div className="flex flex-col items-center gap-6 text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={`${titleClass} ${titleColor}`} style={{ maxWidth: titleWidth }}>
          {title}
        </h2>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
      <div className="flex flex-col gap-6">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={`${titleClass} ${titleColor}`} style={{ maxWidth: titleWidth }}>
          {title}
        </h2>
      </div>
      {description && (
        <p className="shrink-0 text-base leading-[1.55] text-[#5b6270] sm:text-[18px]" style={{ maxWidth: descriptionWidth }}>
          {description}
        </p>
      )}
    </div>
  );
}
