import { BRAND } from "@/content/shared";
import type { SiteContent } from "@/content/types";
import LangSwitcher from "./LangSwitcher";

export default function SiteHeader({ c }: { c: SiteContent }) {
  return (
    <>
      <a className="skip-link" href="#main">{c.skipLink}</a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top">
            {BRAND.name}
            <span className="brand-tag">{BRAND.tag}</span>
          </a>
          <div className="header-right">
            <nav className="main-nav" aria-label={c.nav.ariaLabel}>
              {c.nav.links.map((l) => (
                <a key={l.href} href={l.href}>{l.label}</a>
              ))}
            </nav>
            <LangSwitcher current={c.locale} label={c.nav.langLabel} />
          </div>
        </div>
      </header>
    </>
  );
}
