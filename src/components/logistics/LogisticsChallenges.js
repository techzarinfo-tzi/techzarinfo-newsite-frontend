/* eslint-disable @next/next/no-img-element -- small static SVG icons and decorations (raster images use next/image) */
import { DEMO_URL } from "@/config/demo";
import SectionHeader from "./SectionHeader";
import ChallengeCard, { FeaturedChallengeCard } from "./ChallengeCard";
import LogisticsButton from "./LogisticsButton";

const FEATURED = {
  title: "Shipments delayed frequently?",
  solution: "Track every shipment with our smart mobile apps!",
  image: "/logistics/challenge-shipments.png",
  alt: "Truck on a highway at sunset beside a phone showing live shipment tracking",
};

// photo: where the photo sits in the 398×239 card; fade: the black left-hand fade over it
const CHALLENGES = [
  {
    title: "Bookings getting complicated?",
    solution: "Simplify every booking with our custom website & app",
    image: "/logistics/challenge-bookings.png",
    alt: "Warehouse operator creating a shipment booking on a laptop",
    photo: { left: 14, width: 468, height: 239 },
    fade: { left: -1, width: 295 },
  },
  {
    title: "Drivers losing connection?",
    solution: "Connect your teams through our mobile app!",
    image: "/logistics/challenge-drivers.png",
    alt: "Truck driver in a high-visibility vest using the connected driver app",
    photo: { left: -23, width: 469, height: 239 },
    fade: { left: -1, width: 194 },
  },
  {
    title: "Customers demanding updates?",
    solution: "Our app keeps them informed with real-time notifications!",
    image: "/logistics/challenge-customers.png",
    alt: "Customer smiling at real-time delivery status notifications on her phone",
    photo: { left: 24, width: 469, height: 239 },
    fade: { left: -1, width: 295 },
    titleWidth: 261,
    solutionWidth: 253,
  },
  {
    title: "Deliveries lacking visibility?",
    solution: "Bring every delivery into view with our tracking app!",
    image: "/logistics/challenge-deliveries.png",
    alt: "Dispatcher following a delivery route on a tracking dashboard",
    photo: { left: 54, width: 476, height: 243 },
    fade: { left: 49, width: 135 },
  },
];

export default function LogisticsChallenges() {
  return (
    <section className="relative overflow-hidden bg-[#0a0d12]">
      {/* Orange haze behind the top of the card grid */}
      <img
        src="/logistics/challenges-glow.svg"
        alt=""
        aria-hidden="true"
        width="1302"
        height="471"
        className="pointer-events-none absolute top-[133px] left-1/2 max-w-none -translate-x-1/2"
      />

      <div className="relative mx-auto flex max-w-[1231px] flex-col items-center px-5 py-[60px]">
        <SectionHeader
          align="center"
          tone="dark"
          eyebrow="Challenges & Solutions"
          titleWidth={780}
          title={
            <>
              For Every Logistics Problem We Have a <span className="text-[#ff5b1f]">Smarter</span> Digital Answer
            </>
          }
        />

        <div className="mt-[56px] grid w-full gap-[15px] lg:mt-[111px] lg:grid-cols-[365px_1fr]">
          <FeaturedChallengeCard {...FEATURED} />
          <div className="grid gap-x-[15px] gap-y-[16px] md:grid-cols-2">
            {CHALLENGES.map((challenge) => (
              <ChallengeCard key={challenge.title} {...challenge} />
            ))}
          </div>
        </div>

        <LogisticsButton label="Request a Live Tour" href={DEMO_URL} variant="glow" className="mt-[60px]" />
      </div>
    </section>
  );
}
