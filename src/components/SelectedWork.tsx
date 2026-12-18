import type { SiteContent } from "@/content/types";

export default function SelectedWork({ c }: { c: SiteContent }) {
  const w = c.work;
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <p className="eyebrow">{w.eyebrow}</p>
      <h2 id="work-title">{w.title}</h2>
      <div className="case-grid">
        {w.cases.map((k) => (
          <article key={k.title} className="case case-card">
            {k.image && (
              <figure className="case-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={k.image.src} alt={k.image.alt} loading="lazy" />
              </figure>
            )}
            <header className="case-head">
              <p className="case-label">{k.label}</p>
              <h3 className="case-title">{k.title}</h3>
            </header>
            <div className="case-body">
              <h4>{k.problemHeading}</h4>
              <p>{k.problem}</p>
              <h4>{k.builtHeading}</h4>
              <p>{k.built}</p>
              <h4>{k.resultHeading}</h4>
              <p>{k.result}</p>
              {k.links && (k.links.live || k.links.github) && (
                <div className="case-links">
                  {k.links.live && <a href={k.links.live}>{w.liveLabel}</a>}
                  {k.links.github && <a href={k.links.github}>{w.githubLabel}</a>}
                </div>
              )}
              <ul className="case-stack" aria-label={w.stackLabel}>
                {k.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <p className="case-more">{w.more}</p>
      <div className="work-cta">
        <p className="work-cta-line">{w.ctaLine}</p>
        <a className="cta" href="#contact">{w.cta}</a>
      </div>
    </section>
  );
}
