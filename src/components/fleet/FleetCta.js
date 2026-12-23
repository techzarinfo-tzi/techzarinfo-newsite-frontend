"use client";

import { useRef, useState } from "react";
import { FieldInput, FieldSelect } from "@/components/logistics/LeadFields";
import LogisticsButton from "@/components/logistics/LogisticsButton";
import { sendLeadToCrm } from "@/lib/crmLeadService";

// Closing call to action: the headline and intro on the left, the lead form in a white card on the
// right with a soft blue glow under it. The form reuses the logistics lead form's fields
// (logistics/LeadFields.js, in the cool tone) and button (navy variant).
//
// Posted to the backend's /contact-popup (saved as a Contact enquiry, emailed to sales and listed
// in the admin panel). The fields that endpoint doesn't know (company, fleet size, requirement,
// source, page) are kept by the backend as the enquiry's extra details, shown in the admin panel's
// enquiry view. Once saved, the lead is also sent to the CRM (lib/crmLeadService.js).

const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");
const FAILED = "We couldn't send your request, please try again later";
const SOURCE = "Fleet Management Software Page";

const FLEET_SIZES = ["1–10 vehicles", "11–50 vehicles", "51–200 vehicles", "200+ vehicles"];
// The page's services (FleetServices.js)
const REQUIREMENTS = [
  "Fleet Management Software",
  "Transport Management System (TMS)",
  "Vehicle Tracking Software",
  "Fleet Maintenance Management Software",
  "Fleet Management / Transport App",
  "Vehicle Management System",
  "Integrations",
  "White-Label Fleet Software",
  "Other",
];

export default function FleetCta() {
  const formRef = useRef(null);
  // A ref, not the `sending` state: a fast double click lands before React re-renders
  const inFlight = useRef(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { ok: boolean, text: string }

  const onSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const lead = {
      name: String(data.name).trim(),
      email: String(data.email).trim(),
      phone: String(data.phone).trim(),
      service: `Fleet Management: ${data.requirement}`,
      company: String(data.company).trim(),
      fleetSize: data.fleetSize,
      requirement: data.requirement,
      source: SOURCE,
      page: window.location.pathname,
    };

    inFlight.current = true;
    setSending(true);
    setStatus(null);
    // Sent to the admin panel (website backend) and the CRM at the same time, independently: the
    // request counts as sent when either one accepts it, so one being down never loses the lead.
    const saveToAdmin = async () => {
      const res = await fetch(`${apiUrl}/contact-popup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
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
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          requirement: lead.requirement,
          source: SOURCE,
          company: lead.company,
          fleetSize: lead.fleetSize,
          page: lead.page,
        }),
      ]);
      if (!admin.ok && !crmOk) throw admin.err;
      if (!admin.ok) console.error("[Fleet] Not saved to the admin panel, but sent to the CRM:", admin.err);
      formRef.current?.reset();
      setStatus({ ok: true, text: "Thank you! Our team will send your free project estimate shortly." });
    } catch (err) {
      setStatus({ ok: false, text: err instanceof TypeError ? FAILED : err.message });
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  };

  return (
    <section
      id="fleet-enquiry"
      data-guide="fleetCta"
      aria-labelledby="fleet-cta-title"
      className="relative overflow-hidden bg-white px-4 section-y sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1180px] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,470px)] lg:gap-16">
        <div className="min-w-0 lg:pt-2">
          <h2
            id="fleet-cta-title"
            className="max-w-[15em] text-[28px] font-semibold leading-[1.2] tracking-tight text-balance text-[#002461] sm:text-[34px] lg:text-[40px]"
          >
            Ready to build your fleet management software?
          </h2>
          <p className="mt-3 max-w-[30em] text-[15px] leading-snug text-[#002461] sm:text-[17px]">
            Tell us what you need and get a free project estimate from our team.
          </p>
        </div>

        <div className="relative min-w-0">
          {/* Soft blue glow under the card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -bottom-16 top-1/3 -z-0 bg-[radial-gradient(ellipse_60%_55%_at_55%_70%,rgba(120,150,255,0.35),transparent_70%)] blur-2xl"
          />
          <form
            ref={formRef}
            onSubmit={onSubmit}
            className="relative flex flex-col gap-[16px] rounded-[6px] bg-white px-5 py-6 shadow-[0_24px_56px_-12px_rgba(13,31,77,0.18)] sm:px-[18px] sm:py-[18px] lg:px-[18px]"
          >
            <FieldInput tone="cool" id="fleet-name" name="name" label="Name" placeholder="Your full name" autoComplete="name" maxLength={100} required />
            <FieldInput tone="cool" id="fleet-email" name="email" type="email" label="Email Address" placeholder="you@company.com" autoComplete="email" required />
            <FieldInput
              tone="cool"
              id="fleet-phone"
              name="phone"
              type="tel"
              label="Mobile Number"
              placeholder="+91 00000 00000"
              autoComplete="tel"
              pattern="[0-9+ \-]{5,20}"
              maxLength={20}
              required
            />
            <FieldInput tone="cool" id="fleet-company" name="company" label="Company Name" placeholder="Your company" autoComplete="organization" maxLength={150} required />
            <FieldSelect tone="cool" id="fleet-size" name="fleetSize" label="Fleet size" placeholder="1–10 vehicles" options={FLEET_SIZES} required />
            <FieldSelect tone="cool" id="fleet-requirement" name="requirement" label="Requirement" placeholder="Select a solution" options={REQUIREMENTS} required />
            <LogisticsButton type="submit" variant="navy" label={sending ? "Sending…" : "Submit Request"} disabled={sending} className="w-full" />
            {status && (
              <p role={status.ok ? "status" : "alert"} className={`text-[14px] leading-snug ${status.ok ? "text-[#1f7a3f]" : "text-[#d92d20]"}`}>
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
