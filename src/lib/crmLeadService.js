// Shared CRM lead submission used by the website enquiry forms.
// Leads land in the CRM's "techzarinfo" tenant through the same public
// contact-form pipeline every tenant's website uses.
//
// submitContactFormLead / trackLeadConversion are the service from the previous site
// (techzar-current-site/frontend/utils/crmLeadService.js), unchanged. On this site every form
// saves to the admin panel first (the website backend) and then mirrors the lead into the CRM with
// sendLeadToCrm, which never throws, so a CRM outage can't break a form that has already been saved.
//
// Set NEXT_PUBLIC_CRM_API_URL in .env (e.g. https://crm-backend-api.techzarinfo.cloud/api).

const DEFAULT_ERROR = "Something went wrong. Please try again.";

/**
 * POST a lead to the CRM public contact-form endpoint.
 * Throws an Error with a user-facing message when the request fails.
 */
export async function submitContactFormLead(payload) {
  if (!process.env.NEXT_PUBLIC_CRM_API_URL) {
    throw new Error(
      "Enquiry form is misconfigured (missing CRM API URL). Please try again later.",
    );
  }

  const crmBaseUrl = process.env.NEXT_PUBLIC_CRM_API_URL.replace(
    /\/api\/?$/,
    "",
  );

  const response = await fetch(
    `${crmBaseUrl}/techzarinfo/api/public/contact-form`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, createAsLead: true }),
    },
  );

  const body = await response.json();

  if (!response.ok || !body.success) {
    throw new Error(body.error || body.message || DEFAULT_ERROR);
  }

  return body;
}

/** Fire the Meta Pixel "Lead" conversion event, if the pixel is loaded. */
export function trackLeadConversion() {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "Lead");
  }
}

// A lead with the same key is sent at most once per this window (per page load): it covers double
// clicks, retries and the same form being re-sent unchanged, without blocking a genuinely new
// enquiry later on.
const DEDUPE_WINDOW_MS = 10 * 60 * 1000;
const recentLeads = new Map(); // key -> time it was sent (or started sending)

const leadKey = (payload) =>
  [payload.source, payload.email, payload.phone, payload.requirement, payload.message]
    .map((v) => String(v ?? "").trim().toLowerCase())
    .join("|");

/**
 * Mirror a lead that was already saved to the admin panel into the CRM.
 * Never throws and never blocks the form: failures are only logged. Returns true when the CRM
 * accepted the lead, false when it failed or was skipped as a duplicate.
 *
 * `dedupeKey` (optional) identifies the submission; by default it is built from the source,
 * email, phone, requirement and message.
 */
export async function sendLeadToCrm(payload, { dedupeKey } = {}) {
  const key = dedupeKey || leadKey(payload);
  const now = Date.now();
  for (const [k, at] of recentLeads) if (now - at > DEDUPE_WINDOW_MS) recentLeads.delete(k);
  if (recentLeads.has(key)) return false;
  recentLeads.set(key, now);

  try {
    await submitContactFormLead(payload);
    return true;
  } catch (err) {
    // Let a later retry of the same lead through, since this one didn't reach the CRM
    recentLeads.delete(key);
    console.error("[CRM] Lead was saved to the admin panel but could not be sent to the CRM:", err);
    return false;
  }
}
