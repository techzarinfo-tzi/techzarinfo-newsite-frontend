"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const ASSETS = "/service/mobile-app/delivered";

// Apps we've delivered: an auto-playing fan of app screens with the current one inside an iPhone
// frame in the middle (per the Framer reference). Three screens fan out on each side, smaller and
// further back the further out they are; every few seconds the fan slides one step left, passing
// behind the phone, and the phone's screen cross-fades to the next app.
//
// Screens are 640 x 1386 webps cut from the supplied 1704 x 3692 PNGs in the same folder.
const APPS = [
  { src: `${ASSETS}/inventa.webp`, name: "Inventaa product catalogue app" },
  { src: `${ASSETS}/lms.webp`, name: "Online learning app" },
  { src: `${ASSETS}/crm.webp`, name: "Sales CRM app" },
  { src: `${ASSETS}/map.webp`, name: "Travel services app" },
  { src: `${ASSETS}/falah.webp`, name: "Falah prayer app" },
  { src: `${ASSETS}/masjid.webp`, name: "Masjid e Jadeed community app" },
  { src: `${ASSETS}/sports.webp`, name: "Speedster sports app" },
];
const N = APPS.length;
// The fan runs over two copies of the list, so a card always leaves past the left edge and a
// different one arrives from the right; the jump back round happens while both are invisible.
const LOOP = [...APPS, ...APPS];
const L = LOOP.length;
const INTERVAL = 2000;

// Fan slots by distance from the phone, in design px (scaled by --u). Slot 0 sits hidden behind
// the phone; slot 4 is off-stage and transparent. x = centre offset, s = scale, b = brightness.
const SLOTS = [
  { x: 0, s: 1.2, z: 0, b: 1, o: 1 },
  { x: 281, s: 1, z: 30, b: 1, o: 1 },
  { x: 483, s: 0.91, z: 20, b: 0.92, o: 1 },
  { x: 667, s: 0.82, z: 10, b: 0.82, o: 1 },
  { x: 840, s: 0.74, z: 0, b: 0.8, o: 0 },
];

function offsetOf(k, active) {
  let d = (((k - active) % L) + L) % L;
  if (d > L / 2) d -= L;
  return d;
}

export default function MobileDelivered() {
  const [active, setActive] = useState(0);
  const stageRef = useRef(null);
  const paused = useRef({ hover: false, offscreen: true });

  useEffect(() => {
    // Reduced motion: keep the fan still
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(([e]) => (paused.current.offscreen = !e.isIntersecting), {
      threshold: 0.25,
    });
    if (stageRef.current) io.observe(stageRef.current);

    const id = setInterval(() => {
      const p = paused.current;
      if (p.hover || p.offscreen || document.hidden) return;
      setActive((a) => (a + 1) % L);
    }, INTERVAL);

    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, []);

  const current = active % N;

  return (
    <section data-guide="mobileDelivered" className="overflow-x-clip bg-white py-8 sm:py-10 lg:py-12">
      {/* Title and intro, styled as the site's section headings (TestimonialsHeading.js) */}
      <div className="mx-auto max-w-[800px] px-4 text-center sm:px-6">
        <h2 className="text-[26px] font-bold leading-[1.2] text-[#002148] sm:text-[32px] lg:text-[36px]">
          Satisfaction delivered by our services
        </h2>
        <p className="mx-auto mt-3 max-w-[760px] text-[15px] leading-normal text-[#002148] sm:text-base lg:text-lg">
          Discover our software development company&apos;s commitment to excellence. We provide a range of
          exceptional services tailored to meet your specific needs, delivering innovative solutions that
          empower your business
        </p>
      </div>
      <div
        ref={stageRef}
        onMouseEnter={() => (paused.current.hover = true)}
        onMouseLeave={() => (paused.current.hover = false)}
        // --u: one design px. The stage shows +-1 screens on phones, +-2 on tablets, +-3 on desktop,
        // and scales with the screen, up to 1.25x the design size: by width (the outer screens run
        // past the edges, where they're clipped) and by height, so the carousel itself always fits
        // in one view (the heading above may scroll off while it's in view). The height budget
        // leaves room for the bottom blur strip (--bb-h).
        className="relative mx-auto mt-4 h-[calc(var(--u)*700)] w-full [--u:min(1.25px,calc((100vw-32px)/480),calc((100svh-160px-var(--bb-h,64px))/700))] sm:mt-6 sm:[--u:min(1.25px,calc((100vw-48px)/820),calc((100svh-100px-var(--bb-h,80px))/700))] lg:mt-8 lg:[--u:min(1.25px,calc((100vw-64px)/1300),calc((100svh-60px-var(--bb-h,96px))/700))]"
      >
        {/* The fan (decorative: the phone carries the accessible image) */}
        <div aria-hidden="true">
          {LOOP.map((app, k) => {
            const d = offsetOf(k, active);
            const dist = Math.min(Math.abs(d), 4);
            const slot = SLOTS[dist];
            const x = Math.sign(d) * slot.x;
            return (
              <div
                key={k}
                className={`absolute top-1/2 left-1/2 h-[calc(var(--u)*500)] w-[calc(var(--u)*212)] overflow-hidden rounded-[calc(var(--u)*22)] bg-[#e9f5ff] shadow-[0_calc(var(--u)*22)_calc(var(--u)*40)_calc(var(--u)*-14)_rgba(0,20,60,0.4)] transition-[transform,filter,opacity] duration-[550ms] ease-[cubic-bezier(0.22,0.8,0.25,1)] motion-reduce:transition-none ${
                  dist >= 2 ? "max-sm:opacity-0!" : ""
                } ${dist >= 3 ? "max-lg:opacity-0!" : ""}`}
                style={{
                  transform: `translate(-50%, -50%) translateX(calc(var(--u) * ${x})) scale(${slot.s})`,
                  zIndex: slot.z,
                  opacity: slot.o,
                  filter: `brightness(${slot.b})`,
                }}
              >
                <Image
                  src={app.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 250px, 160px"
                  className="object-cover object-top"
                />
              </div>
            );
          })}
        </div>

        {/* The phone: dark bezel, dynamic island, home bar; its screen cross-fades between apps */}
        <div className="absolute top-1/2 left-1/2 z-50 h-[calc(var(--u)*676)] w-[calc(var(--u)*350)] -translate-x-1/2 -translate-y-1/2 rounded-[calc(var(--u)*56)] bg-[#1b2236] p-[calc(var(--u)*11)] shadow-[0_calc(var(--u)*40)_calc(var(--u)*70)_calc(var(--u)*-24)_rgba(0,20,60,0.55),inset_0_0_0_calc(var(--u)*2)_#3b4560]">
          {/* Side buttons */}
          <span aria-hidden="true" className="absolute top-[calc(var(--u)*130)] left-[calc(var(--u)*-3)] h-[calc(var(--u)*34)] w-[calc(var(--u)*3)] rounded-l bg-[#2a3249]" />
          <span aria-hidden="true" className="absolute top-[calc(var(--u)*180)] left-[calc(var(--u)*-3)] h-[calc(var(--u)*58)] w-[calc(var(--u)*3)] rounded-l bg-[#2a3249]" />
          <span aria-hidden="true" className="absolute top-[calc(var(--u)*200)] right-[calc(var(--u)*-3)] h-[calc(var(--u)*86)] w-[calc(var(--u)*3)] rounded-r bg-[#2a3249]" />

          <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--u)*45)] bg-white">
            {APPS.map((app, i) => (
              <Image
                key={app.src}
                src={app.src}
                alt={app.name}
                aria-hidden={i !== current}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 390px, 70vw"
                className={`object-cover object-top transition-opacity duration-[400ms] motion-reduce:transition-none ${
                  i === current ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <span aria-hidden="true" className="absolute top-[calc(var(--u)*12)] left-1/2 h-[calc(var(--u)*30)] w-[calc(var(--u)*100)] -translate-x-1/2 rounded-full bg-[#0b0f1a]" />
            <span aria-hidden="true" className="absolute bottom-[calc(var(--u)*9)] left-1/2 h-[calc(var(--u)*5)] w-[calc(var(--u)*110)] -translate-x-1/2 rounded-full bg-[#1b2236]/70" />
          </div>
        </div>
      </div>
    </section>
  );
}
