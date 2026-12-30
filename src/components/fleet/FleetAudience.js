"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import "./FleetAudience.css";
import { Building2, Container, Fuel, Package, SatelliteDish, Truck, Van } from "lucide-react";

const ASSETS = "/product/logestics/build";

// "Who we build for": a coverflow of seven audience cards. The current card is large in the
// middle; the others fan out to each side, smaller and further back the further out they are.
//
// Auto: it moves on one card every INTERVAL, pausing while the pointer is over it, while it has
// keyboard focus, while being dragged, while off screen or in a background tab, and not at all for
// people who prefer reduced motion. Hand: drag or swipe sideways, click a side card, use the dots,
// or the arrow keys when it has focus. Any hand move restarts the auto timer.
//
// The ring is circular: each card's offset from the current one is wrapped into -3..3, so a card
// leaving one end reappears at the other. Each card has its own icon (Lucide) for its audience. That jump is made without a transition (fading in), so
// it never flies across the middle.
const CARDS = [
  {
    title: "Transport Companies",
    icon: Building2,
    text: "Bookings, trips, billing and reports for your whole transport business in one system.",
    image: `${ASSETS}/4.png`,
    alt: "Logistics warehouse with loading docks at dawn",
  },
  {
    title: "3PL & Logistics Providers",
    icon: Container,
    text: "Coordinate multiple clients, shipments, and logistics operations seamlessly.",
    image: `${ASSETS}/3.png`,
    alt: "Container truck at a port with cranes and a cargo ship",
  },
  {
    title: "Truck Fleet Owners",
    icon: Truck,
    text: "Manage vehicles, drivers, routes, and fleet performance from one place.",
    image: `${ASSETS}/2.png`,
    alt: "Row of white trucks parked at sunset",
  },
  {
    title: "Cargo & Goods Carriers",
    icon: Package,
    text: "Simplify cargo movement, track consignments, and ensure timely deliveries.",
    image: `${ASSETS}/1.png`,
    alt: "Cargo truck driving on a highway at sunset",
  },
  {
    title: "Tanker & Bulk Operators",
    icon: Fuel,
    text: "Manage specialized fleets, monitor loads and maintain operational visibility.",
    image: `${ASSETS}/5.png`,
    alt: "Fuel tanker truck on the highway",
  },
  {
    title: "GPS & Telematics Companies",
    icon: SatelliteDish,
    text: "Add tracking technology with fleet and transport management built on top.",
    image: `${ASSETS}/6.png`,
    alt: "Satellite dish on a rooftop at dusk",
  },
  {
    title: "Delivery Fleets",
    icon: Van,
    text: "Plan routes, dispatch drivers and give customers live delivery tracking.",
    // Should be a delivery-vans photo: 7.png is currently a copy of 6.png
    image: `${ASSETS}/7.png`,
    alt: "Delivery vans at a distribution centre",
  },
];
const N = CARDS.length;
const START = 3; // Cargo & Goods Carriers in the middle, as in the design
const INTERVAL = 3500;
const SWIPE = 40; // px of drag that counts as a swipe

// Slots by distance from the middle card, in design px (scaled by --u): x = centre offset,
// s = scale. Measured from the design.
const SLOTS = [
  { x: 0, s: 1 },
  { x: 240, s: 0.87 },
  { x: 395, s: 0.74 },
  { x: 540, s: 0.56 },
];

// The card's offset from the current one, wrapped into -3..3
const offsetOf = (i, active) => {
  let d = (i - active) % N;
  if (d > N / 2) d -= N;
  if (d < -N / 2) d += N;
  return d;
};

// title / subtitle default to the main fleet page's; other fleet pages pass their own.
export default function FleetAudience({ title = "Who we build for", subtitle = "Build for every player in the Logistics Ecosystem" }) {
  const [active, setActive] = useState(START);
  const [jumped, setJumped] = useState(() => new Set());
  const [drag, setDrag] = useState(0);
  const timer = useRef(null);
  const paused = useRef({ hover: false, focus: false, drag: false, hidden: false, offscreen: true });
  const dragStart = useRef(null);
  // Set when a drag ends, so the click that follows it doesn't also pick a card
  const justDragged = useRef(false);
  const rootRef = useRef(null);
  // The current card, readable from timers and handlers without waiting for a render
  const activeRef = useRef(START);

  const go = useCallback((next) => {
    const cur = activeRef.current;
    const target = ((((typeof next === "function" ? next(cur) : next) % N) + N) % N);
    if (target === cur) return;
    // Every card moves by the same number of slots, except those wrapping round to the other end:
    // those jump there without sliding (see .is-hop)
    const stepBy = Math.abs(offsetOf(target, cur));
    const moved = new Set();
    for (let i = 0; i < N; i++) {
      if (Math.abs(offsetOf(i, target) - offsetOf(i, cur)) > stepBy) moved.add(i);
    }
    activeRef.current = target;
    setJumped(moved);
    setActive(target);
  }, []);

  // Once the jumped cards are in their new place (hidden), let them fade in
  useEffect(() => {
    if (!jumped.size) return;
    const id = setTimeout(() => setJumped(new Set()), 50);
    return () => clearTimeout(id);
  }, [jumped]);

  const restart = useCallback(() => {
    clearInterval(timer.current);
    const p = paused.current;
    if (p.hover || p.focus || p.drag || p.hidden || p.offscreen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(() => go((a) => a + 1), INTERVAL);
  }, [go]);

  const setPaused = useCallback(
    (key, value) => {
      paused.current[key] = value;
      restart();
    },
    [restart]
  );

  useEffect(() => {
    const onVisibility = () => setPaused("hidden", document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    const io = new IntersectionObserver(([entry]) => setPaused("offscreen", !entry.isIntersecting), { threshold: 0.3 });
    if (rootRef.current) io.observe(rootRef.current);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
      clearInterval(timer.current);
    };
  }, [setPaused]);

  // Hand moves: step, then restart the auto timer from zero
  const step = (delta) => {
    go((a) => a + delta);
    restart();
  };
  const jumpTo = (i) => {
    go(i);
    restart();
  };

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragStart.current = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
    setPaused("drag", true);
  };
  const onPointerMove = (e) => {
    const s = dragStart.current;
    if (!s || s.id !== e.pointerId) return;
    const dx = e.clientX - s.x;
    if (!s.moved && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(e.clientY - s.y)) {
      s.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (s.moved) setDrag(dx);
  };
  const endDrag = (e) => {
    const s = dragStart.current;
    if (!s || s.id !== e.pointerId) return;
    dragStart.current = null;
    const dx = e.clientX - s.x;
    setDrag(0);
    if (s.moved && Math.abs(dx) > SWIPE) go((a) => a + (dx < 0 ? 1 : -1));
    // A click without a drag on a side card is handled by the card itself
    justDragged.current = s.moved;
    setPaused("drag", false);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <section
      ref={rootRef}
      data-guide="fleetAudience"
      aria-labelledby="fleet-audience-title"
      className="fa overflow-hidden bg-white section-y"
    >
      <div className="px-4 text-center sm:px-6">
        <h2
          id="fleet-audience-title"
          className="text-[28px] font-medium leading-[1.25] tracking-tight text-balance text-[#002461] sm:text-[34px] lg:text-[40px]"
        >
          {title}
        </h2>
        <p className="mx-auto mt-2 max-w-[36em] text-[15px] leading-snug text-[#002461] sm:text-[17px]">
          {subtitle}
        </p>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={typeof title === "string" ? title : "Who we build for"}
        tabIndex={0}
        className="fa-stage relative mx-auto mt-8 touch-pan-y select-none outline-none focus-visible:ring-2 focus-visible:ring-[#1559e0]/40 sm:mt-12"
        onKeyDown={onKeyDown}
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused("hover", true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setPaused("hover", false)}
        onFocus={() => setPaused("focus", true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused("focus", false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={{ "--drag": `${drag}px` }}
      >
        <ul className="relative h-full">
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            const d = offsetOf(i, active);
            const slot = SLOTS[Math.abs(d)];
            const isActive = d === 0;
            const hop = jumped.has(i);
            return (
              <li
                key={card.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${N}: ${card.title}`}
                aria-hidden={!isActive}
                onClick={() => {
                  if (justDragged.current) {
                    justDragged.current = false;
                    return;
                  }
                  if (!isActive) jumpTo(i);
                }}
                className={`fa-card ${isActive ? "is-active" : "cursor-pointer"} ${hop ? "is-hop" : ""} ${drag ? "is-dragging" : ""}`}
                style={{
                  "--x": Math.sign(d) * slot.x,
                  "--s": slot.s,
                  zIndex: 10 - Math.abs(d),
                }}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  draggable={false}
                  sizes="(min-width: 1024px) 300px, 200px"
                  className="pointer-events-none object-cover"
                />
                <div className="fa-shade" aria-hidden="true" />
                <div className="fa-copy">
                  <span aria-hidden="true" className="fa-icon">
                    <Icon strokeWidth={2} />
                  </span>
                  <h3 className="fa-title">{card.title}</h3>
                  <p className="fa-text">{card.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-6 flex justify-center gap-1.5 sm:mt-8">
        {CARDS.map((card, i) => (
          <button
            key={card.title}
            type="button"
            aria-label={`Show ${card.title}`}
            aria-current={i === active}
            onClick={() => jumpTo(i)}
            className="group flex h-6 items-center px-0.5"
          >
            <span
              className={`block h-[6px] rounded-full transition-[width,background-color] duration-300 ${
                i === active ? "w-[18px] bg-[#002461]" : "w-[6px] bg-[#c8d2e6] group-hover:bg-[#8ea0c6]"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
