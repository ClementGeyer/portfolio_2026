import { AGENTDOCK } from "@/content/shared";
import type { SiteContent } from "@/content/types";
import ExternalLink from "./ExternalLink";
import SectionHead from "./SectionHead";
import TraySpecimen from "./TraySpecimen";

export default function PersonalProjects({ c }: { c: SiteContent }) {
  const p = c.personal;
  const a = p.agentdock;
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead id="projects-title" eyebrow={p.eyebrow} title={p.title} note={p.note} />
        <article className="featured-sheet">
          <div className="featured-body">
            <div>
              <div className="agentdock-header">
                <div className="agentdock-icon-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="agentdock-svg" src={AGENTDOCK.icon.src} alt={AGENTDOCK.icon.alt} width={68} height={68} />
                </div>
                <div>
                  <div className="agentdock-meta-top">
                    <span className="meta-tag">{a.badge}</span>
                    <span className="meta-sep" aria-hidden="true">·</span>
                    <span className="meta-year">{AGENTDOCK.year}</span>
                  </div>
                  <h3 className="featured-title">{AGENTDOCK.name}</h3>
                  <p className="featured-subtitle">{a.subtitle}</p>
                </div>
              </div>
              <p className="featured-desc">{a.text}</p>
              <p className="featured-detail">{a.detail}</p>
            </div>
            <div className="featured-footer">
              <div className="mono-stack">{AGENTDOCK.stack}</div>
              <div className="featured-links">
                <ExternalLink className="btn-primary" href={AGENTDOCK.website} label={a.websiteLabel} context={AGENTDOCK.name} newTabLabel={c.newTabLabel} />
                <ExternalLink className="btn-secondary" href={AGENTDOCK.github} label={a.githubLabel} context={AGENTDOCK.name} newTabLabel={c.newTabLabel} />
              </div>
            </div>
          </div>
          <TraySpecimen caption={a.specimenCaption} />
        </article>
      </div>
    </section>
  );
}
