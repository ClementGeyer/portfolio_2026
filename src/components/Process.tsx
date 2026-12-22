import type { SiteContent } from "@/content/types";
import Eyebrow from "./Eyebrow";

export default function Process({ c }: { c: SiteContent }) {
  const h = c.how;
  return (
    <section id="how-i-work" className="section" aria-labelledby="how-title">
      <Eyebrow n={4}>{h.eyebrow}</Eyebrow>
      <h2 id="how-title">{h.title}</h2>
      <ol className="steps">
        {h.steps.map((s, i) => (
          <li key={s.title}>
            <span className="step-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
