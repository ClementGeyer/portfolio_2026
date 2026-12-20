import type { SiteContent } from "@/content/types";
import CopyEmailButton from "./CopyEmailButton";

export default function Contact({ c }: { c: SiteContent }) {
  const k = c.contact;
  return (
    <section id="contact" className="band" aria-labelledby="contact-title">
      <div className="band-inner">
        <p className="eyebrow">{k.eyebrow}</p>
        <h2 id="contact-title">{k.title}</h2>
        <div className="contact-row">
          <a className="contact-mail" href={`mailto:${k.email}`}>{k.email}</a>
          <CopyEmailButton email={k.email} label={k.copyLabel} copiedLabel={k.copiedLabel} />
        </div>
        <p className="contact-where">{k.where}</p>
        <ul className="contact-links">
          {k.links.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
