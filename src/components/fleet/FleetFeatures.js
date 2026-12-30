import { ChartColumn, CircleAlert, FileText, Files, Fuel, MapPin, MapPinned, Route, Users } from "lucide-react";
import FleetMapLaptop from "./FleetMapLaptop";

// "Features we can build into your system": the laptop with the live 3D route map
// (FleetMapLaptop) on the left, the features as two columns of pills on the right, filled column
// by column as in the design (one column on phones, laptop above). Icons from Lucide.
const FEATURES = [
  { icon: MapPin, label: "Real time Tracking" },
  { icon: Route, label: "Route Planning" },
  { icon: MapPinned, label: "Customer Tracking Links" },
  { icon: FileText, label: "Automated Invoicing" },
  { icon: Users, label: "Role Based Access" },
  { icon: Fuel, label: "Fuel Monitoring" },
  { icon: ChartColumn, label: "Driver behaviour Scoring" },
  { icon: Files, label: "Document Management" },
  { icon: CircleAlert, label: "Custom Reports" },
];

// title / features default to the main fleet page's; other fleet pages pass their own.
export default function FleetFeatures({ title = "Features we can build into your system", features = FEATURES }) {
  return (
    <section
      data-guide="fleetFeatures"
      aria-labelledby="fleet-features-title"
      className="relative overflow-hidden bg-linear-to-b from-white via-[#eef5ff] to-[#e3efff] px-4 section-y sm:px-6 lg:px-8"
    >
      <h2
        id="fleet-features-title"
        className="mx-auto max-w-[22em] text-center text-[28px] font-medium leading-[1.25] tracking-tight text-balance text-[#002461] sm:text-[34px] lg:text-[40px]"
      >
        {title}
      </h2>

      <div className="mx-auto mt-10 grid max-w-[1240px] items-center gap-10 sm:mt-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-8">
        <div className="mx-auto w-full max-w-[680px] lg:-ml-4">
          <FleetMapLaptop />
        </div>

        <ul className="mx-auto grid w-full max-w-[560px] gap-3 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5" aria-label="Features">
          {features.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-xl border border-[#cfe2fb] bg-linear-to-b from-white to-[#f1f7ff] px-4 py-3 text-[15px] leading-snug text-[#0d1f4d] shadow-[0_6px_18px_-14px_rgba(0,36,97,0.35)]"
            >
              <Icon aria-hidden="true" className="size-[18px] shrink-0 text-[#1559e0]" strokeWidth={2} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
