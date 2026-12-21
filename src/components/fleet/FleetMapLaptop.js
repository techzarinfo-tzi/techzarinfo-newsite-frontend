"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, Check, Truck } from "lucide-react";
import "./FleetMapLaptop.css";

// The "Features" laptop (public/product/logestics/features.svg, which wraps a 1628 x 966 PNG) with
// its flat road map replaced by a live 3D one: a tilted city plane with raised buildings, parks, a
// river and the blue route, trucks driving along it to the pin, and a slow camera drift.
//
// The laptop screen is in perspective, so the scene is drawn in a flat SCENE_W x SCENE_H box and
// warped onto the map's four corners on the screen (MAP_QUAD, in image pixels, measured from the
// artwork) with a matrix3d homography, recomputed when the image box resizes. Until then (and
// without JavaScript) the scene stays hidden and the image's own flat map shows.
//
// The two stat cards in the artwork overlap the map, so they are rebuilt as HTML over the
// originals (CARD boxes, also in image pixels); sizes use cqw so they scale with the image.

const IMG_W = 1628;
const IMG_H = 966;

// The map's corners on the screen (TL, TR, BR, BL), grown ~6px so the scene's panel-coloured rim
// hides any sub-pixel difference from the artwork's edge
const MAP_QUAD = [
  [335, 226],
  [1155, 260],
  [1222, 748],
  [442, 756],
];
const SCENE_W = 820;
const SCENE_H = 520;

const pct = (v, total) => `${(v / total) * 100}%`;
const box = ([l, t, r, b]) => ({ left: pct(l, IMG_W), top: pct(t, IMG_H), width: pct(r - l, IMG_W), height: pct(b - t, IMG_H) });
const ON_TIME_BOX = box([46, 564, 553, 763]);
const FUEL_BOX = box([1019, 166, 1490, 358]);

// CSS matrix3d taking the w x h box onto quad (homography, unit square -> quad, after Heckbert)
function quadMatrix(w, h, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den;
  const k = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3;
  const d = y1 - y0 + g * y1, e = y3 - y0 + k * y3;
  // Scale from the box's pixels to the unit square
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1];
  return `matrix3d(${m.map((v) => +v.toFixed(8)).join(",")})`;
}

// Scene: a 1200 x 1100 city plane. Roads and parks are one SVG; the route is shared by the drawn
// line and the trucks' offset-path, so they stay on it.
const ROUTE = "M 160 900 C 260 860 300 780 330 700 S 480 690 560 700 S 720 640 760 560 S 840 420 860 330 S 900 230 940 200";
const PIN = { x: 940, y: 200 };

// The city runs past the plane's box (the ground is drawn from -600 to 1800) so the zoomed-out
// view never shows its edge
const MAJOR_ROADS = [
  "M -600 310 L -50 300 C 200 280 400 320 600 290 S 1000 260 1250 300 L 1800 290",
  "M -600 690 L -50 700 C 250 720 500 680 700 700 S 1050 730 1250 690 L 1800 700",
  "M 310 -600 L 300 -50 C 280 250 330 500 300 750 S 280 1000 300 1150 L 290 1700",
  "M 840 -600 L 850 -50 C 870 250 830 500 860 800 S 880 1000 850 1150 L 860 1700",
  "M -600 -250 C 0 -230 600 -270 1800 -240",
  "M 1450 -600 C 1430 200 1470 900 1440 1700",
  "M -320 -600 C -300 200 -340 900 -310 1700",
];
const MINOR_ROADS = [
  "M -600 110 C 300 130 700 90 1800 120",
  "M -600 480 C 300 470 600 500 1800 470",
  "M -600 880 C 300 870 600 900 1800 860",
  "M -600 1020 C 300 1000 600 1040 1800 1000",
  "M -600 1300 C 300 1280 900 1320 1800 1290",
  "M -600 -420 C 300 -400 900 -440 1800 -410",
  "M 100 -600 C 120 400 80 700 110 1700",
  "M 560 -600 C 540 300 580 600 560 1700",
  "M 700 -600 C 720 300 690 600 710 1700",
  "M 1050 -600 C 1030 400 1070 700 1040 1700",
  "M 1250 -600 C 1270 400 1230 900 1260 1700",
  "M -130 -600 C -110 400 -150 900 -120 1700",
  "M 300 300 L 560 480",
  "M 860 480 L 1050 700",
  "M -320 1300 L -120 1020",
  "M 1250 120 L 1440 -240",
];
const PARKS = [
  "M 360 340 C 420 320 510 330 520 380 S 500 460 430 455 S 350 420 360 340 Z",
  "M 900 80 L 1030 90 C 1060 140 1050 210 1020 240 L 910 230 C 880 180 880 120 900 80 Z",
  "M 130 740 C 200 720 270 740 270 790 S 220 860 150 850 S 100 770 130 740 Z",
  "M 1300 330 L 1410 340 L 1400 450 L 1290 440 Z",
  "M -280 140 L -150 130 L -160 260 L -270 270 Z",
];
const RIVER = "M 1800 760 L 1250 820 C 1050 860 950 980 700 1000 S 400 1080 200 1150 L -600 1400";

// [x, y, width, depth, height] on the plane
const BUILDINGS = [
  [130, 140, 90, 70, 70],
  [330, 140, 80, 60, 110],
  [450, 150, 70, 90, 60],
  [600, 130, 60, 60, 90],
  [730, 150, 80, 70, 50],
  [1080, 140, 70, 80, 80],
  [120, 330, 80, 80, 50],
  [590, 330, 70, 60, 120],
  [1080, 330, 80, 90, 60],
  [130, 500, 90, 80, 80],
  [360, 500, 70, 90, 40],
  [960, 500, 70, 80, 100],
  [420, 740, 90, 70, 60],
  [620, 760, 80, 80, 90],
  [960, 750, 90, 70, 50],
  [480, 900, 70, 60, 40],
  [-260, 330, 90, 80, 70],
  [-60, 140, 80, 70, 100],
  [-80, 520, 90, 90, 60],
  [1300, 140, 80, 80, 120],
  [1290, 520, 90, 80, 70],
  [1080, 760, 70, 70, 90],
  [380, -200, 90, 70, 80],
  [920, -200, 80, 80, 60],
  [1300, 740, 80, 70, 50],
];

// [animation delay (s), where the truck rests on the route when motion is reduced]
// The stat cards' thickness layers (see .fm-card-depth)
const DEPTH = [1, 2, 3, 4, 5, 6];
const Depth = () => DEPTH.map((i) => <span key={i} className="fm-card-depth" style={{ "--i": i }} />);

const TRUCKS = [
  [-1.4, "15%"],
  [-6.2, "48%"],
  [-10.9, "80%"],
];

function Building({ x, y, w, d, h }) {
  return (
    <div className="fm-bld" style={{ left: x, top: y, width: w, height: d, "--h": `${h}px` }}>
      <span className="fm-bld-top" />
      <span className="fm-bld-s" />
      <span className="fm-bld-n" />
      <span className="fm-bld-w" />
      <span className="fm-bld-e" />
    </div>
  );
}

function MapScene() {
  return (
    <div className="fm-view">
      <div className="fm-plane">
        <svg className="fm-ground" viewBox="-600 -600 2400 2300" aria-hidden="true">
          <rect x="-600" y="-600" width="2400" height="2300" fill="#d8e2f3" />
          {PARKS.map((p) => (
            <path key={p} d={p} fill="#bfe3c3" />
          ))}
          <path d={RIVER} fill="none" stroke="#a8c7f3" strokeWidth="30" strokeLinecap="round" />
          <g fill="none" stroke="#fff" strokeLinecap="round">
            {MINOR_ROADS.map((p) => (
              <path key={p} d={p} strokeWidth="9" />
            ))}
            {MAJOR_ROADS.map((p) => (
              <path key={p} d={p} strokeWidth="20" />
            ))}
          </g>
          <path d={ROUTE} fill="none" stroke="#1f63ff" strokeOpacity="0.22" strokeWidth="28" strokeLinecap="round" />
          <path d={ROUTE} fill="none" stroke="#1f63ff" strokeWidth="13" strokeLinecap="round" />
          <path className="fm-flow" d={ROUTE} fill="none" stroke="#9cc0ff" strokeWidth="5" strokeLinecap="round" strokeDasharray="14 26" />
          <circle className="fm-ring" cx={PIN.x} cy={PIN.y} r="34" fill="#1f63ff" />
        </svg>

        {BUILDINGS.map(([x, y, w, d, h]) => (
          <Building key={`${x}-${y}`} x={x} y={y} w={w} d={d} h={h} />
        ))}

        {TRUCKS.map(([delay, at]) => (
          <div key={at} className="fm-truck" style={{ offsetPath: `path("${ROUTE}")`, "--delay": `${delay}s`, "--at": at }}>
            <span className="fm-bill">
              <span className="fm-truck-badge">
                <Truck strokeWidth={2.2} />
              </span>
            </span>
          </div>
        ))}

        <div className="fm-pin" style={{ left: PIN.x, top: PIN.y }}>
          <span className="fm-bill">
            <svg className="fm-pin-icon" viewBox="0 0 48 64" aria-hidden="true">
              <path d="M24 2C12 2 3 11 3 23c0 15 21 37 21 37s21-22 21-37C45 11 36 2 24 2Z" fill="#1559e0" stroke="#fff" strokeWidth="3" />
              <circle cx="24" cy="23" r="8" fill="#fff" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function FleetMapLaptop() {
  const rootRef = useRef(null);
  const [transform, setTransform] = useState(null);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const update = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width) return;
      const sx = width / IMG_W, sy = height / IMG_H;
      setTransform(quadMatrix(SCENE_W, SCENE_H, MAP_QUAD.map(([x, y]) => [x * sx, y * sy])));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="fm-laptop relative w-full">
      <Image
        src="/product/logestics/features.svg"
        alt="Fleet tracking dashboard on a laptop: a live 3D route map with trucks heading to their destination, on-time delivery at 96% and fuel usage down 8.4%"
        width={676}
        height={401}
        unoptimized
        className="block h-auto w-full"
      />

      <div
        aria-hidden="true"
        className="fm-screen"
        style={{ width: SCENE_W, height: SCENE_H, transform: transform ?? undefined, visibility: transform ? "visible" : "hidden" }}
      >
        <MapScene />
      </div>

      {/* The artwork's stat cards, rebuilt over the originals as 3D cards (tilted, with thickness,
          floating) so the 3D map sits beneath them */}
      <div aria-hidden="true" className="fm-card fm-card--left" style={ON_TIME_BOX}>
        <div className="fm-card-body">
          <Depth />
          <span className="fm-card-check">
            <Check strokeWidth={3} />
          </span>
          <span className="flex flex-col">
            <span className="fm-card-label">On-Time Delivery</span>
            <span className="fm-card-value">96%</span>
          </span>
        </div>
      </div>
      <div aria-hidden="true" className="fm-card fm-card--right" style={FUEL_BOX}>
        <div className="fm-card-body">
          <Depth />
          <svg className="fm-card-bars" viewBox="0 0 40 40" aria-hidden="true">
            <defs>
              <linearGradient id="fm-bar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2f7bff" />
                <stop offset="1" stopColor="#1559e0" />
              </linearGradient>
            </defs>
            <rect x="2" y="22" width="9" height="16" rx="2.5" fill="url(#fm-bar)" />
            <rect x="15.5" y="12" width="9" height="26" rx="2.5" fill="url(#fm-bar)" />
            <rect x="29" y="2" width="9" height="36" rx="2.5" fill="url(#fm-bar)" />
          </svg>
          <span className="flex flex-col">
            <span className="fm-card-label">Fuel Usage</span>
            <span className="fm-card-value">
              <ArrowDown className="fm-card-arrow" strokeWidth={3} />
              -8.4%
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
