/* eslint-disable @next/next/no-img-element -- small static SVG icons and decorations (raster images use next/image) */
import LeadForm from "./LeadForm";

const STEPS = ["Order Placed", "Shipment Dispatched", "Delivery Completed", "Payment Received"];

// Closing call to action: headline and a delivery-progress timeline on the left, the stacked
// lead form on the right with an orange glow behind it.
export default function LogisticsCta() {
  return (
    <section id="logistics-enquiry" className="relative overflow-hidden bg-[#0a0d12]">
      {/* Columns flex below 1440px (the headline column gives way, the form keeps its width); the
          design's exact 73px / 720px / 530px / 117px split applies from 1440px up. */}
      <div className="mx-auto grid max-w-[1440px] gap-[48px] px-5 pt-[64px] pb-[80px] sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,470px)] lg:gap-[40px] lg:pt-[81px] lg:pb-[124px] xl:grid-cols-[minmax(0,720px)_530px] xl:justify-between min-[1440px]:gap-0 min-[1440px]:pr-[117px] min-[1440px]:pl-[73px]">
        <div className="relative min-w-0">
          <h2 className="max-w-[720px] text-[32px] leading-[1.08] font-medium tracking-[-0.025em] text-white sm:text-[40px] xl:text-[44px]">
            Move Your Logistics Business Forward with Powerful Website &amp; App
          </h2>

          <div className="mt-[40px] flex gap-[22px] lg:mt-[65px] lg:ml-[8px]">
            <div className="relative h-[280px] w-[11px] shrink-0 sm:h-[344px]">
              <img
                src="/logistics/timeline-line.svg"
                alt=""
                aria-hidden="true"
                width="340.541"
                height="11.0006"
                className="absolute top-1/2 left-1/2 h-[11px] w-[280px] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90 sm:w-[340.541px]"
              />
            </div>
            <ol className="flex flex-col gap-[48px] font-sans text-[20px] leading-normal font-semibold text-[#f9cfb6] sm:gap-[69px] sm:text-[23px]">
              {STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="relative min-w-0 lg:self-start">
          {/* Orange glow behind the form, anchored to the card so it follows it at every width */}
          <img
            src="/logistics/cta-glow.svg"
            alt=""
            aria-hidden="true"
            width="965.45"
            height="1302.42"
            className="pointer-events-none absolute top-[-282px] left-[-233px] hidden max-w-none -scale-y-100 lg:block"
          />
          <div className="relative rounded-[6px] bg-white px-5 py-6 shadow-[0_24px_56px_0_#0a0d121f] sm:px-[32px] sm:py-[28px]">
            <LeadForm layout="stacked" idPrefix="cta-lead" />
          </div>
        </div>
      </div>
    </section>
  );
}
