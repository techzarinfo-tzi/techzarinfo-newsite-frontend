// A client component: its cards hold icon components, which can't be passed from a server
// component into DataActionSection (a client component)
"use client";

import { Activity, CalendarDays, ChartColumnIncreasing, Database } from "lucide-react";
import { DataActionSection } from "@/components/cmms/CmmsDataAction";

// The CMMS page's "Data into Action" section (DataActionSection: left-aligned heading, four
// tinted cards with an icon tile and arrow badge, the same entrance and hover), with ZAAR's four
// outcomes. Tints as on CMMS and in the design: blue, green, violet, blue. Icons from Lucide.
const outcomes = [
  {
    Icon: ChartColumnIncreasing,
    title: "Real-time Reporting",
    text: "Capture and generate reports instantly, keeping you informed with live updates directly from the field.",
    tint: "from-[#f4f8ff] to-[#ebf2fe]",
    tile: "bg-[#dbe8fe] text-[#1d5fe0]",
  },
  {
    Icon: Database,
    title: "Seamless Data Integration",
    text: "Effortlessly integrate data from various sources, providing a holistic view for better decision-making.",
    tint: "from-[#f3fbf6] to-[#e9f7ef]",
    tile: "bg-[#d5f2e1] text-[#1c9a52]",
  },
  {
    Icon: Activity,
    title: "Advanced Analytics",
    text: "Utilize powerful analytics tools to derive meaningful insights from your field data, empowering data-driven strategies and optimizations.",
    tint: "from-[#f6f5ff] to-[#eeecfe]",
    tile: "bg-[#e2defd] text-[#4537c4]",
  },
  {
    Icon: CalendarDays,
    title: "Project Scheduling",
    text: "Efficiently plan and manage projects with streamlined scheduling in our field service application.",
    tint: "from-[#f4f8ff] to-[#eaf1fe]",
    tile: "bg-[#d9e7ff] text-[#2a6cf0]",
  },
];

export default function ZaarOperations() {
  return (
    <DataActionSection
      guide="zaarOperations"
      title="What Field Reporting Software Brings to Your Operations"
      text="Turn field activities into actionable insights with real-time updates, task scheduling, team monitoring, and performance reports. Gain better visibility, improve coordination, and make informed decisions."
      outcomes={outcomes}
      uppercaseTitles={false}
    />
  );
}
