import type { SiteContent } from "@/content/types";
import LangSwitch from "./LangSwitch";
import ScrollEffects from "./ScrollEffects";

export default function SitePage({ c }: { c: SiteContent }) {
  return (
    <>
      <a className="skip-link" href="#main">{c.skipLink}</a>
      <header className="top">
        <div className="top-inner">
          <a className="brand" href="#hero">Clément Geyer</a>
          <nav className="top-nav" aria-label={c.nav.ariaLabel}>
            {c.nav.links.map((l) => (
              <a key={l.href} className="nav-section" href={l.href}>{l.label}</a>
            ))}
            <LangSwitch c={c} />
            <a href="#contact">{c.nav.contact}</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="hero" className="section">
          <h1>{c.hero.title}</h1>
          <p className="subline">{c.hero.subline}</p>
          <div className="hero-actions">
            <a className="cta" href="#contact">{c.hero.cta}</a>
            <a className="hero-link" href="#work">{c.hero.secondary}</a>
          </div>
          <p className="proof">{c.hero.proof}</p>
          <dl className="meta">
            <div><dt>{c.hero.languagesLabel}</dt><dd>{c.hero.languages}</dd></div>
          </dl>
        </section>

        <section id="work" className="section" aria-labelledby="work-title">
          <h2 id="work-title">{c.work.title}</h2>
          <div className="case-grid">
            {c.work.cases.map((k) => (
              <article key={k.title} className="case case-card">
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
                  <p className="case-stack">{k.stack}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="case-more">{c.work.more}</p>
          <div className="work-cta">
            <p className="work-cta-line">{c.work.ctaLine}</p>
            <a className="cta" href="#contact">{c.work.cta}</a>
          </div>
        </section>

        <section id="how-i-work" className="section" aria-labelledby="how-title">
          <h2 id="how-title">{c.how.title}</h2>
          <ol className="steps">
            {c.how.steps.map((s, i) => (
              <li key={s.title}>
                <span className="step-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <h2 id="about-title">{c.about.title}</h2>
          <div className="about-text">
            {c.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="contact" className="band" aria-labelledby="contact-title">
          <div className="band-inner">
            <h2 id="contact-title">{c.contact.title}</h2>
            <p className="contact-mail"><a href={`mailto:${c.contact.email}`}>{c.contact.email}</a></p>
            <p className="contact-reply">{c.contact.reply}</p>
            <p className="contact-where">{c.contact.where}</p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="foot-inner">
          <p className="foot-mail"><a href={`mailto:${c.contact.email}`}>{c.contact.email}</a></p>
          <ul className="foot-links">
            {c.footer.links.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
          <LangSwitch c={c} />
          <p className="foot-copy">{c.footer.copy}</p>
        </div>
      </footer>
      <ScrollEffects />
    </>
  );
}
