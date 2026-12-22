import type { SiteContent } from "@/content/types";
import Eyebrow from "./Eyebrow";

export default function Services({ c }: { c: SiteContent }) {
  const s = c.services;
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <Eyebrow n={1}>{s.eyebrow}</Eyebrow>
      <h2 id="services-title">{s.title}</h2>
      <div className="service-grid">
        {s.cards.map((k, i) => (
          <article key={k.title} className="service-card">
            <span className="service-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <h3>{k.title}</h3>
            <p>{k.text}</p>
            <p className="service-foot">{k.footer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
