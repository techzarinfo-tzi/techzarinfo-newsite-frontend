import Image from "next/image";

// "One Connected Platform": centered heading over the dashboard + phone mockup
export default function LogisticsPlatform() {
  return (
    <section className="bg-[#f4f2ee]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-5 pt-[27px] pb-[64px] sm:px-8">
        <div className="flex max-w-[660px] flex-col items-center gap-[13px] text-center">
          <h2 className="text-[32px] leading-[1.04] font-medium tracking-[-0.03em] text-[#0a0d12] sm:text-[40px] lg:text-[46px]">
            Your Logistics Operations. One Connected Platform.
          </h2>
          <p className="max-w-[606px] text-[16px] leading-[1.55] text-[#5b6270] sm:text-[18px]">
            Explore a unified platform built to simplify fleet management, shipment tracking, and delivery operations.
          </p>
        </div>
        <Image
          src="/logistics/platform-dashboard.png"
          alt="Logistics dashboard showing shipments, fleet status and delivery analytics, with the companion mobile tracking app"
          width={998}
          height={499}
          sizes="(min-width: 1040px) 998px, 100vw"
          className="mt-[24px] h-auto w-full max-w-[998px] lg:mt-[11px]"
        />
      </div>
    </section>
  );
}
