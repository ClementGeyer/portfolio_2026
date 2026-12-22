import type { SiteContent } from "@/content/types";
import Eyebrow from "./Eyebrow";

export default function TechStack({ c }: { c: SiteContent }) {
  const s = c.stack;
  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <Eyebrow n={2}>{s.eyebrow}</Eyebrow>
      <h2 id="stack-title">{s.title}</h2>
      <dl className="stack-rows">
        {s.rows.map((r) => (
          <div key={r.label} className="stack-row">
            <dt>{r.label}</dt>
            <dd>
              <ul className="chips">
                {r.chips.map((chip) => <li key={chip}>{chip}</li>)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
