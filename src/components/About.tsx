import type { SiteContent } from "@/content/types";
import SectionHead from "./SectionHead";

export default function About({ c }: { c: SiteContent }) {
  const a = c.about;
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHead id="about-title" eyebrow={a.eyebrow} title={a.title} note={a.note} />
        <div className="about-grid">
          <div className="about-prose">
            {a.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="stack-ledger">
            {a.stack.map((s) => (
              <div key={s.label} className="stack-row">
                <dt className="stack-group">{s.label}</dt>
                <dd className="stack-items">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ol className="process-strip">
          {a.steps.map((s, i) => (
            <li key={s.title}>
              <span className="process-step-num" aria-hidden="true">{`0${i + 1}`}</span>
              <h3 className="process-step-title">{s.title}</h3>
              <p className="process-step-text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
