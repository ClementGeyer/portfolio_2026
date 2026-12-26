import type { SiteContent } from "@/content/types";
import ConceptProjects from "./ConceptProjects";
import SectionHead from "./SectionHead";

export default function SelectedWork({ c }: { c: SiteContent }) {
  const w = c.work;
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <SectionHead id="work-title" eyebrow={w.eyebrow} title={w.title} note={w.note} />
        <div className="work-ledger">
          {w.cases.map((k, i) => (
            <article key={k.title} className="ledger-row">
              <div>
                <span className="ledger-index" aria-hidden="true">{`0${i + 1}`}</span>
                <div className="ledger-period">
                  {k.engagement}
                  <br />
                  {k.period}
                </div>
              </div>
              <div>
                <h3 className="ledger-title">{k.title}</h3>
                <p className="ledger-text">{k.text}</p>
              </div>
              <div className="ledger-side">
                <div>
                  <span className="ledger-outcome-label">{w.resultLabel}</span>
                  <p className="ledger-outcome">{k.result}</p>
                </div>
                <div className="mono-stack">{k.stack}</div>
              </div>
            </article>
          ))}
        </div>
        <ConceptProjects c={c} />
      </div>
    </section>
  );
}
