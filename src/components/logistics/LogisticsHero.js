import Image from "next/image";
import { DEMO_URL } from "@/config/demo";
import LogisticsButton from "./LogisticsButton";
import LeadForm from "./LeadForm";
import HeroVideo from "./HeroVideo";

// Full-bleed highway video (HeroVideo.js) with the headline on a dark left-hand wash, and the lead form card
// overlapping its bottom edge (163px on desktop).
export default function LogisticsHero() {
  return (
    <section id="transport-management-software" className="relative bg-[#f4f2ee] pb-[14px]">
      <div className="relative overflow-hidden xl:h-[880px]">
        <HeroVideo
          src="/logistics/fleethero.mp4"
          poster="/logistics/fleethero-poster.webp"
          alt="Trucks and cars on a city highway leading to a skyline"
          className="object-cover object-[60%_center] lg:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(10,13,18,0.6) 0%, rgba(10,13,18,0) 22%, rgba(10,13,18,0) 70%, rgba(10,13,18,0.45) 100%), linear-gradient(90deg, rgba(10,13,18,0.9) 0%, rgba(10,13,18,0.55) 42%, rgba(10,13,18,0) 75%)",
          }}
        />

        <div className="relative mx-auto max-w-[1440px] px-5 pt-[112px] pb-[203px] sm:px-8 sm:pt-[128px] xl:px-[80px] xl:pt-[104px] xl:pb-0">
          <div className="flex max-w-[912px] flex-col gap-[15px]">
            {/* "You Pay It, You Own It | No Hidden Cost" badge artwork, cropped as in the design */}
            <div className="relative aspect-[372/53] w-[300px] overflow-hidden sm:w-[372px]">
              <Image
                src="/logistics/hero-badges.png"
                alt="You Pay It, You Own It. No Hidden Cost."
                width={2172}
                height={724}
                sizes="(min-width: 640px) 390px, 315px"
                preload
                className="absolute top-[-70.27%] left-[-4.65%] h-[243.24%] w-[104.65%] max-w-none"
              />
            </div>

            <div className="flex flex-col gap-[20px] sm:gap-[28px]">
              <h1 className="text-[36px] leading-[1.06] font-medium tracking-[-0.035em] text-white sm:text-[48px] lg:text-[56px] xl:text-[62px] xl:leading-[1.02]">
                Move Your Logistics Business with Powerful Software &amp; Mobile Apps All in One Place
              </h1>
              <p className="max-w-[540px] text-[16px] leading-[1.52] text-white/80 sm:text-[19px]">
                We build custom websites and mobile apps that simplify your bookings, connect customers easily, streamline delivery
                teams, and provide real-time shipment tracking.
              </p>
            </div>

            <div className="pt-[12px]">
              <LogisticsButton label="Book a Demo" href={DEMO_URL} />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-[163px] w-[calc(100%-40px)] max-w-[1009px] rounded-[10px] bg-white px-5 py-6 shadow-[0_0_4px_9px_#00000005] sm:w-[calc(100%-64px)] sm:px-[33px] sm:pt-[25px] sm:pr-[32px] sm:pb-[26px]">
        <LeadForm layout="inline" idPrefix="hero-lead" />
      </div>
    </section>
  );
}
