import type { SiteContent } from "@/content/types";
import CopyEmailButton from "./CopyEmailButton";
import Eyebrow from "./Eyebrow";
import ParisClock from "./ParisClock";
import { ExternalArrow, ProfileIcon } from "./icons";

export default function Contact({ c }: { c: SiteContent }) {
  const k = c.contact;
  return (
    <section id="contact" className="band" aria-labelledby="contact-title">
      <div className="band-inner">
        <div className="contact-panel">
          <div className="contact-primary">
            <div className="contact-top">
              <Eyebrow n={6}>{k.eyebrow}</Eyebrow>
              <p className="pill"><span className="pill-dot" aria-hidden="true" />{c.hero.pill}</p>
            </div>
            <h2 id="contact-title">{k.title}</h2>
            <p className="contact-note">{k.note}</p>
            <div className="contact-email-box">
              <a className="contact-mail" href={`mailto:${k.email}`}>{k.email}</a>
              <CopyEmailButton email={k.email} label={k.copyLabel} copiedLabel={k.copiedLabel} />
            </div>
          </div>
          <div className="contact-aside">
            <div className="contact-meta-cell">
              <p className="contact-label">{k.locationLabel}</p>
              <p className="contact-where">{k.where}</p>
              <ParisClock locale={c.locale} label={k.clockLabel} />
              <p className="contact-languages">{k.languages}</p>
            </div>
            <div className="contact-profiles">
              <ul className="contact-links">
                {k.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${[l.label, l.handle].filter(Boolean).join(" ")} (${c.work.newTabLabel})`}
                    >
                      <span className="contact-link-main">
                        {l.icon && <ProfileIcon name={l.icon} />}
                        <span className="contact-link-label">{l.label}</span>
                        {l.handle && <span className="contact-link-handle">{l.handle}</span>}
                      </span>
                      <ExternalArrow />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
