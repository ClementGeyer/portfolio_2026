import type { CaseStudy, SiteContent } from "@/content/types";
import Eyebrow from "./Eyebrow";
import { ExternalArrow } from "./icons";

type Work = SiteContent["work"];

/** `grouped`: the card sits under an h3 group title, so its headings go one level down. */
function CaseCard({ k, w, grouped = false }: { k: CaseStudy; w: Work; grouped?: boolean }) {
  const Title = grouped ? "h4" : "h3";
  const Label = grouped ? "h5" : "h4";
  return (
    <article className="case case-card">
      {k.image && (
        <figure className="case-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={k.image.src} alt={k.image.alt} width={1440} height={900} loading="lazy" />
        </figure>
      )}
      <header className="case-head">
        <p className="case-label">{k.label}</p>
        <Title className="case-title">{k.title}</Title>
      </header>
      <div className="case-body">
        <Label>{k.problemHeading}</Label>
        <p>{k.problem}</p>
        <Label>{k.builtHeading}</Label>
        <p>{k.built}</p>
        <Label>{k.resultHeading}</Label>
        <p>{k.result}</p>
        <div className="case-foot">
          {k.links && (k.links.live || k.links.github) && (
            <div className="case-links">
              {k.links.live && (
                <a
                  className="btn-outline case-live"
                  href={k.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${w.liveLabel}: ${k.title} (${w.newTabLabel})`}
                >
                  {w.liveLabel}
                  <ExternalArrow />
                </a>
              )}
              {k.links.github && <a href={k.links.github}>{w.githubLabel}</a>}
            </div>
          )}
          <ul className="case-stack" aria-label={w.stackLabel}>
            {k.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function SelectedWork({ c }: { c: SiteContent }) {
  const w = c.work;
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <Eyebrow n={3}>{w.eyebrow}</Eyebrow>
      <h2 id="work-title">{w.title}</h2>
      <div className="case-grid">
        {w.cases.map((k) => (
          <CaseCard key={k.title} k={k} w={w} />
        ))}
      </div>
      <h3 className="work-group-title">{w.conceptTitle}</h3>
      <p className="work-group-note">{w.conceptNote}</p>
      <div className="case-grid">
        {w.concepts.map((k) => (
          <CaseCard key={k.title} k={k} w={w} grouped />
        ))}
      </div>
      <h3 className="work-group-title">{w.personalTitle}</h3>
      <p className="work-group-note">{w.personalNote}</p>
      <div className="case-grid">
        {w.personals.map((k) => (
          <CaseCard key={k.title} k={k} w={w} grouped />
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
