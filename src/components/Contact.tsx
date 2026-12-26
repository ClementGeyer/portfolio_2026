import { EMAIL, PROFILES } from "@/content/shared";
import type { SiteContent } from "@/content/types";
import CopyEmailButton from "./CopyEmailButton";
import ExternalLink from "./ExternalLink";

export default function Contact({ c }: { c: SiteContent }) {
  const k = c.contact;
  return (
    <section id="contact" className="contact-band" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div>
          <span className="eyebrow">{k.eyebrow}</span>
          <h2 id="contact-title" className="contact-title">{k.title}</h2>
          <p className="contact-note">{k.note}</p>
          <div className="email-action-row">
            <a className="email-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <CopyEmailButton email={EMAIL} label={k.copyLabel} copiedLabel={k.copiedLabel} />
          </div>
        </div>
        <dl className="contact-rail">
          {k.facts.map((f) => (
            <div key={f.label} className="contact-rail-row">
              <dt className="spec-label">{f.label}</dt>
              <dd className="spec-value">{f.value}</dd>
            </div>
          ))}
          <div className="contact-rail-row">
            <dt className="spec-label">{k.linksLabel}</dt>
            <dd className="spec-value spec-links">
              {PROFILES.map((l) => (
                <ExternalLink key={l.href} href={l.href} label={`${l.label} ↗`} newTabLabel={c.newTabLabel} />
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
