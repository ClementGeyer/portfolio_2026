import type { SiteContent } from "@/content/types";
import LangSwitcher from "./LangSwitcher";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader({ c }: { c: SiteContent }) {
  return (
    <>
      <a className="skip-link" href="#main">{c.skipLink}</a>
      <header className="top">
        <div className="top-inner">
          <a className="brand" href={c.path}>Clément Geyer</a>
          <nav className="top-nav" aria-label={c.nav.ariaLabel}>
            {c.nav.links.map((l) => (
              <a key={l.href} className="nav-section" href={l.href}>{l.label}</a>
            ))}
          </nav>
          <div className="top-actions">
            <LangSwitcher c={c} />
            <ThemeToggle c={c} />
            <a className="cta top-cta" href="#contact">{c.nav.contact}</a>
          </div>
        </div>
      </header>
    </>
  );
}
