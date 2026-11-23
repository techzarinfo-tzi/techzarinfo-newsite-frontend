import { TailorMadeSection } from "@/components/lms/LmsTailorMade";

// The LMS page's floating cards around a centred heading (TailorMadeSection), with ZAAR's two sets
// of three cards. As on LMS: the first set grows out of the triangle as the section scrolls in,
// then the section pins and the second set rises in as the first rises out. Slots use the LMS
// positions (top left, right, bottom left), as the design. Each second-set card is no longer than
// the card it shares a slot with, so nothing resizes during the swap.
const slots = [
  {
    place: "xl:left-[13.2%] xl:top-[12%]",
    cards: [
      {
        icon: "templates",
        title: "Customized Reporting Templates",
        text: "Tailor-built reporting templates to suit your construction project's specific needs and workflows.",
      },
      {
        icon: "branding",
        title: "White-Label Branding",
        text: "Launch the app under your own name, logo, and colors, so every crew and client sees your brand.",
      },
    ],
  },
  {
    // A little higher than on LMS (26.4%): this card's text runs a line longer, and it must clear
    // the heading's two lines below it
    place: "xl:right-[6%] xl:top-[20%]",
    cards: [
      {
        icon: "tasks",
        title: "Task Management and Progress Tracking",
        text: "Efficiently manage tasks, track progress, and monitor the status of ongoing activities across your field teams and projects.",
      },
      {
        icon: "offlineSync",
        title: "Offline Capture & Auto Sync",
        text: "Keep reporting on sites with no signal. Entries, photos, and checklists sync automatically once the device is back online.",
      },
    ],
  },
  {
    // Tablet: the odd slot out spans the 2-column grid, centred at one column's width (as on LMS)
    place: "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-10px)] lg:col-span-1 lg:w-auto xl:left-[13.2%] xl:top-[74.3%]",
    cards: [
      {
        icon: "liveData",
        title: "Real-Time Data Capture",
        text: "Capture real-time data on site, enabling instant updates and accurate reporting directly from the field.",
      },
      {
        icon: "geoPhotos",
        title: "Photo & Geo-Tagged Proof",
        text: "Attach time-stamped, location-tagged photos to every report for clear, verifiable site evidence.",
      },
    ],
  },
];

export default function ZaarTailorMade() {
  return (
    <TailorMadeSection
      guide="zaarTailorMade"
      title="Tailor-Made White Label Construction Daily Report App Development"
      titleWidth="max-w-[780px]"
      text="Elevate your construction projects with our bespoke daily report app development. Tailored to your exact needs, our solutions empower seamless data capture, reporting, and insights for optimal project management"
      slots={slots}
    />
  );
}
