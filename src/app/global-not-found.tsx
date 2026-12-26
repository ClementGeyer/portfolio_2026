import type { Metadata } from "next";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import { fontClassName } from "./fonts";
import LangSwitcher from "@/components/LangSwitcher";
import SiteFooter from "@/components/SiteFooter";
import { en } from "@/content/en";
import { BRAND } from "@/content/shared";

export const metadata: Metadata = {
  title: "Page not found – Clément Geyer",
  robots: { index: false },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
};

export default function GlobalNotFound() {
  const n = en.notFound;
  return (
    <html lang="en" className={fontClassName}>
      <body>
        <a className="skip-link" href="#main">{en.skipLink}</a>
        <header className="site-header">
          <div className="container header-inner">
            <a className="brand" href="/">
              {BRAND.name}
              <span className="brand-tag">{BRAND.tag}</span>
            </a>
            <LangSwitcher label={en.nav.langLabel} />
          </div>
        </header>

        <main id="main" className="container notfound">
          <div>
            <h1 className="section-title">{n.title}</h1>
            <p>{n.text}</p>
            <p><a className="inline-link" href="/">{n.backLabel}</a></p>
          </div>
          <div className="notfound-fr" lang="fr">
            <h2 className="section-title">{n.frTitle}</h2>
            <p>{n.frText}</p>
            <p><a className="inline-link" href="/fr/">{n.frBackLabel}</a></p>
          </div>
        </main>

        <SiteFooter c={en} />
      </body>
    </html>
  );
}
