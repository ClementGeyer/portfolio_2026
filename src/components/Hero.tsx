import type { SiteContent } from "@/content/types";
import { ExternalArrow } from "./icons";

export default function Hero({ c }: { c: SiteContent }) {
  const h = c.hero;
  return (
    <section id="hero" className="section">
      <div className="hero-main">
        <p className="pill"><span className="pill-dot" aria-hidden="true" />{h.pill}</p>
        <h1>{h.title}</h1>
        <p className="subline">{h.subline}</p>
        <p className="hero-stack">{h.stack}</p>
        <div className="hero-actions">
          <a className="cta" href="#contact">{h.cta}</a>
          <a className="btn-outline" href="#work">{h.secondary}</a>
        </div>
      </div>
      <dl className="facts">
        {h.facts.map((f) => (
          <div key={f.label} className="fact">
            <dt>{f.label}</dt>
            <dd>
              {f.value}
              {f.links && (
                <ul className="fact-links">
                  {f.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label} (${c.work.newTabLabel})`}>
                        {l.label}
                        <ExternalArrow />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
