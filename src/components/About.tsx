import type { SiteContent } from "@/content/types";
import Eyebrow from "./Eyebrow";

export default function About({ c }: { c: SiteContent }) {
  const a = c.about;
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <Eyebrow n={5}>{a.eyebrow}</Eyebrow>
      <h2 id="about-title">{a.title}</h2>
      <div className="about-text">
        {a.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <aside className="about-card" aria-labelledby="about-card-title">
        <h3 id="about-card-title">{a.card.title}</h3>
        <dl>
          {a.card.rows.map((r) => (
            <div key={r.label} className="about-row">
              <dt>{r.label}</dt>
              <dd>
                {r.links ? (
                  <ul className="fact-links">
                    {r.links.map((l) => (
                      <li key={l.href}><a href={l.href}>{l.label}</a></li>
                    ))}
                  </ul>
                ) : (
                  r.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  );
}
