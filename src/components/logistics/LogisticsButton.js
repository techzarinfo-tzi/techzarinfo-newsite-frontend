/* eslint-disable @next/next/no-img-element -- small static SVG icons and decorations (raster images use next/image) */
import DemoLink from "@/components/common/DemoLink";
import { DEMO_URL } from "@/config/demo";
import "./logistics.css";

// The logistics page's call-to-action button: a label with a right arrow, 52px tall.
//   variant "solid" (default): flat orange, used in the hero and on the lead form submit
//   variant "glow": the glowing orange surface (see logistics.css), used by "Request a Live Tour"
//   variant "navy": flat navy, the site's brand colour (the fleet management page's lead form)
// Renders the Calendly demo link for href={DEMO_URL}, an <a> for any other href, else a <button>.

const variants = {
  solid:
    "rounded-[4px] bg-[#ff5b1f] transition-colors hover:bg-[#ec4f15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b1f] disabled:cursor-not-allowed disabled:opacity-70",
  glow: "lg-glow",
  navy: "rounded-[4px] bg-[#002461] transition-colors hover:bg-[#0a3480] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002461] disabled:cursor-not-allowed disabled:opacity-70",
};

export default function LogisticsButton({ label, href, variant = "solid", className = "", ...props }) {
  const classes = `inline-flex h-[52px] items-center justify-center gap-[10px] px-[26px] text-[15px] leading-normal font-medium whitespace-nowrap text-white ${variants[variant]} ${className}`;
  const content = (
    <>
      <span className="relative">{label}</span>
      <img src="/logistics/arrow-right.svg" alt="" aria-hidden="true" width="16" height="16" className="relative shrink-0" />
    </>
  );

  if (href === DEMO_URL) {
    return (
      <DemoLink className={classes} {...props}>
        {content}
      </DemoLink>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
