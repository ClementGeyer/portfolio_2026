import { CONCEPT_YEAR } from "@/content/shared";
import type { SiteContent } from "@/content/types";
import ExternalLink from "./ExternalLink";

/** Subsection of Selected work: three plates with a drawn preview, no screenshots. */
export default function ConceptProjects({ c }: { c: SiteContent }) {
  const k = c.concepts;
  return (
    <>
      <div className="subsection-head">
        <h3 className="subsection-title">{k.title}</h3>
        <p className="subsection-note">{k.note}</p>
      </div>
      <div className="concept-grid">
        {k.items.map((p) => (
          <article key={p.name} className="concept-plate">
            <div className={`plate-preview ${p.theme}`}>
              <div className="plate-bar">
                <span>{p.host}</span>
                <span>{CONCEPT_YEAR}</span>
              </div>
              <div>
                <div className="plate-specimen-title">{p.name}</div>
                <div className="plate-specimen-sub">{p.tagline}</div>
              </div>
              <div className="plate-swatch-row" aria-hidden="true">
                {p.swatches.map((color) => (
                  <span key={color} className="swatch" style={{ background: color }} />
                ))}
              </div>
            </div>
            <div className="plate-body">
              <h4 className="plate-title">{p.title}</h4>
              <p className="plate-desc">{p.text}</p>
              <div className="plate-footer">
                <ExternalLink className="plate-link" href={p.href} label={k.liveLabel} context={p.name} newTabLabel={c.newTabLabel} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
