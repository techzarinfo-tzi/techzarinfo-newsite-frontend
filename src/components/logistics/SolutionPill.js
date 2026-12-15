/* eslint-disable @next/next/no-img-element -- small static SVG icons and decorations (raster images use next/image) */
import "./logistics.css";

// The glowing "✓ Our Solution" tag on the challenge cards. "lg" on the tall card, "sm" (0.751 scale)
// on the small ones.
const sizes = {
  lg: {
    surface: "lg-glow px-[6.748px] py-[3.374px]",
    gap: "gap-[1.35px]",
    tick: { src: "/logistics/tick.svg", size: 20.2454 },
    text: "text-[13.497px] tracking-[-0.4049px]",
  },
  sm: {
    surface: "lg-glow lg-glow--sm px-[5.068px] py-[2.534px]",
    gap: "gap-[1.014px]",
    tick: { src: "/logistics/tick-sm.svg", size: 15.2044 },
    text: "text-[10.136px] tracking-[-0.3041px]",
  },
};

export default function SolutionPill({ size = "sm" }) {
  const s = sizes[size];
  return (
    <span className={`inline-flex items-center ${s.surface}`}>
      <span className={`relative flex items-center ${s.gap}`}>
        <img src={s.tick.src} alt="" aria-hidden="true" width={s.tick.size} height={s.tick.size} />
        <span className={`leading-[1.04] whitespace-nowrap text-white ${s.text}`}>Our Solution</span>
      </span>
    </span>
  );
}
