import { EMAIL, GITHUB, PROFILES, X, X_HANDLE } from "@/content/shared";
import type { SiteContent } from "@/content/types";
import ExternalLink from "./ExternalLink";

export default function Hero({ c }: { c: SiteContent }) {
  const h = c.hero;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="status-line">
          <span className="status-dot" aria-hidden="true" />
          <span>{h.status}</span>
        </div>
        <h1 id="hero-title" className="hero-title">{h.title}</h1>
        <div className="hero-grid">
          <div>
            <p className="hero-lead">{h.lead}</p>
            <p className="hero-stack-note">{h.stack}</p>
            <div className="hero-actions">
              <a className="btn-primary" href={`mailto:${EMAIL}`}>{h.cta}</a>
              <a className="btn-secondary" href="#projects">{h.secondary}</a>
              <div className="hero-inline-group">
                <ExternalLink className="inline-link" href={GITHUB.href} label={`${GITHUB.label} ↗`} newTabLabel={c.newTabLabel} />
                <ExternalLink className="inline-link" href={X.href} label={`${X.label} ${X_HANDLE} ↗`} newTabLabel={c.newTabLabel} />
              </div>
            </div>
          </div>
          <dl className="spec-rail">
            {h.facts.map((f) => (
              <div key={f.label} className="spec-row">
                <dt className="spec-label">{f.label}</dt>
                <dd className="spec-value">{f.value}</dd>
              </div>
            ))}
            <div className="spec-row">
              <dt className="spec-label">{h.profilesLabel}</dt>
              <dd className="spec-value spec-links">
                {PROFILES.map((l) => (
                  <ExternalLink key={l.href} href={l.href} label={l.label} newTabLabel={c.newTabLabel} />
                ))}
              </dd>
            </div>
          </dl>
        </div>
        <div className="capabilities-strip">
          {h.capabilities.map((cap, i) => (
            <div key={cap.title} className="cap-item">
              <span className="cap-num" aria-hidden="true">{`0${i + 1}`}</span>
              <h2 className="cap-title">{cap.title}</h2>
              <p className="cap-desc">{cap.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
