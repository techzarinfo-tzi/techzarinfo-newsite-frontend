import { footerContact, footerSocial } from "@/config/footer";
import WorldRouteMap from "./WorldRouteMap";
import ContactPageForm from "./ContactPageForm";
import "@/components/layout/ContactUsSection.css";
import "./ContactPage.css";

// The Contact Us page: heading, a white card with the interactive world map (and social links)
// beside the site's contact form, and the phone / email cards under it. Phones, email and social
// links come from the footer config, so they stay in step with the footer.

// The Contact Us page's UK line (the footer still lists its own UK number)
const UK_PHONE = { label: "UK", display: "+44-7587719203", tel: "+447587719203" };

// The page's other office lines, listed after India and the UK
const MORE_PHONES = [
  { label: "USA", display: "+1-7039525250", tel: "+17039525250" },
  { label: "MY", display: "+60-1137438536", tel: "+601137438536" },
  { label: "AF", display: "+230-54773555", tel: "+23054773555" },
];

// India first, as in the design; the UK entry swapped for the page's UK line
const phones = [
  ...footerContact.phones
    .map((p) => (p.label === "UK" ? UK_PHONE : p))
    .sort((a, b) => (a.label === "IND" ? -1 : b.label === "IND" ? 1 : 0)),
  ...MORE_PHONES,
];
const salesEmail = footerContact.emails[0];

export default function ContactPageSection() {
  return (
    <section id="contact" data-guide="contact" className="cp" aria-labelledby="cp-title">
      <h1 id="cp-title" className="cp-title">
        Get in touch, let us know how we can help
      </h1>

      <div className="cp-card">
        <div className="cp-map-col">
          <WorldRouteMap className="cp-map" />
          <ul className="cp-social" aria-label="Techzarinfo on social media">
            {footerSocial.map((s) => (
              <li key={s.id}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/contact/${s.id}.svg`} alt="" width="26" height="26" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="cp-form-col">
          <div className="cp-form">
            <ContactPageForm />
          </div>
        </div>
      </div>

      <div className="cp-reach">
        <div className="cp-chip">
          <span className="cp-chip-icon">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/contact/phone.svg" alt="" width="55" height="55" />
          </span>
          <ul>
            {phones.map((p) => (
              <li key={p.label}>
                {p.label} : <a href={`tel:${p.tel}`}>{p.display}</a>
              </li>
            ))}
          </ul>
        </div>
        <a className="cp-chip" href={`mailto:${salesEmail}`}>
          <span className="cp-chip-icon">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/contact/mail.svg" alt="" width="55" height="55" />
          </span>
          <span>{salesEmail}</span>
        </a>
      </div>
    </section>
  );
}
