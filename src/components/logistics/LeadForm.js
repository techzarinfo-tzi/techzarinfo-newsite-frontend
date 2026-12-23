"use client";

import { useRef, useState } from "react";
import { FieldInput, FieldSelect } from "./LeadFields";
import LogisticsButton from "./LogisticsButton";
import { sendLeadToCrm } from "@/lib/crmLeadService";

// The logistics lead form ("Submit Request"), used twice on the page:
//   layout "inline":  the hero card, four inputs over three selects and the button (desktop)
//   layout "stacked": the closing call-to-action card, one field per row and a full-width button
// Posted to the backend's /contact-popup (saved as a Contact enquiry and emailed to sales). That
// endpoint takes name, email, phone, service and message, so the logistics-only answers (company,
// fleet size, timeline) are written into the message.

const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");
const FAILED = "We couldn't send your request, please try again later";

const NEEDS = [
  "Logistics Website",
  "Booking App",
  "Shipment Tracking App",
  "Driver / Delivery App",
  "Fleet Management Software",
  "AI Logistics Platform",
  "Other",
];
const FLEET_SIZES = ["1–10 vehicles", "11–50 vehicles", "51–200 vehicles", "200+ vehicles"];
const TIMELINES = ["Immediately", "Within 1 month", "1–3 months", "3–6 months", "Just exploring"];

export default function LeadForm({ layout = "inline", idPrefix = "lead" }) {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { ok: boolean, text: string }

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setSending(true);
    setStatus(null);
    // Sent to the admin panel (website backend) and the CRM at the same time, independently: the
    // request counts as sent when either one accepts it, so one being down never loses the lead.
    const saveToAdmin = async () => {
      const res = await fetch(`${apiUrl}/contact-popup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          service: `Logistics: ${data.need}`,
          message: [
            `Company: ${data.company}`,
            `Fleet size: ${data.fleet}`,
            `Project timeline: ${data.timeline || "Not specified"}`,
            "Sent from the logistics landing page",
          ].join("\n"),
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body.status !== 1) throw new Error(body.message || body.errors?.[0]?.msg || FAILED);
    };
    try {
      const [admin, crmOk] = await Promise.all([
        saveToAdmin().then(
          () => ({ ok: true }),
          (err) => ({ ok: false, err })
        ),
        sendLeadToCrm({
          name: data.name,
          email: data.email,
          phone: data.phone,
          requirement: data.need,
          source: "Logistics Landing Page",
          startTime: data.timeline || "Not specified",
          company: data.company,
          fleetSize: data.fleet,
          page: window.location.pathname,
        }),
      ]);
      if (!admin.ok && !crmOk) throw admin.err;
      if (!admin.ok) console.error("[Logistics] Not saved to the admin panel, but sent to the CRM:", admin.err);
      formRef.current?.reset();
      setStatus({ ok: true, text: "Thank you! Our logistics team will contact you shortly." });
    } catch (err) {
      setStatus({ ok: false, text: err instanceof TypeError ? FAILED : err.message });
    } finally {
      setSending(false);
    }
  };

  const id = (name) => `${idPrefix}-${name}`;
  const inline = layout === "inline";

  const inputs = (
    <>
      <FieldInput id={id("name")} name="name" label="Name" placeholder="Your full name" autoComplete="name" maxLength={100} required />
      <FieldInput id={id("email")} name="email" type="email" label="Email Address" placeholder="you@company.com" autoComplete="email" required />
      <FieldInput
        id={id("phone")}
        name="phone"
        type="tel"
        label="Mobile Number"
        placeholder="+91 00000 00000"
        autoComplete="tel"
        pattern="[0-9+ \-]{5,20}"
        maxLength={20}
        required
      />
      <FieldInput id={id("company")} name="company" label="Company Name" placeholder="Your company" autoComplete="organization" maxLength={150} required />
    </>
  );

  const selects = (
    <>
      <FieldSelect id={id("need")} name="need" label="What Do You Need?" placeholder={inline ? "Select" : "Select a solution"} options={NEEDS} required />
      <FieldSelect id={id("fleet")} name="fleet" label="Fleet size" placeholder="1–10 vehicles" options={FLEET_SIZES} required />
      <FieldSelect
        id={id("timeline")}
        name="timeline"
        label="Project Timeline"
        placeholder="Choose"
        options={TIMELINES}
        className={inline ? "sm:col-span-2 lg:col-span-1" : ""}
      />
    </>
  );

  const submit = (
    <LogisticsButton type="submit" label={sending ? "Sending…" : "Submit Request"} disabled={sending} className={inline ? "w-full lg:w-auto lg:shrink-0" : "w-full"} />
  );

  const message = status && (
    <p role={status.ok ? "status" : "alert"} className={`text-[14px] leading-snug ${status.ok ? "text-[#1f7a3f]" : "text-[#d92d20]"}`}>
      {status.text}
    </p>
  );

  if (inline) {
    return (
      <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-[16px]">
        <div className="grid gap-[16px] sm:grid-cols-2 lg:grid-cols-4">{inputs}</div>
        <div className="flex flex-col gap-[16px] lg:flex-row lg:items-end lg:pr-[34px]">
          <div className="grid flex-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-3">{selects}</div>
          {submit}
        </div>
        {message}
      </form>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-[16px]">
      {inputs}
      {selects}
      {submit}
      {message}
    </form>
  );
}
