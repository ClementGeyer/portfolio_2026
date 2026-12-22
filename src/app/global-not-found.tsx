import type { Metadata } from "next";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import { themeScript } from "./themeScript";
import { fontClassName } from "./fonts";
import { en } from "@/content/en";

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
    <html lang="en" className={fontClassName} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">{en.skipLink}</a>
        <header className="top">
          <div className="top-inner">
            <a className="brand" href="/">Clément Geyer</a>
            <nav className="top-nav" aria-label={en.nav.langLabel}>
              <span className="lang" role="group" aria-label={en.nav.langLabel}>
                <a href="/" hrefLang="en">EN</a>
                <span aria-hidden="true">/</span>
                <a href="/fr/" hrefLang="fr" lang="fr">FR</a>
              </span>
            </nav>
          </div>
        </header>

        <main id="main" className="section notfound">
          <div>
            <h1>{n.title}</h1>
            <p>{n.text}</p>
            <p><a href="/">{n.backLabel}</a></p>
          </div>
          <div className="notfound-fr" lang="fr">
            <h2>{n.frTitle}</h2>
            <p>{n.frText}</p>
            <p><a href="/fr/">{n.frBackLabel}</a></p>
          </div>
        </main>

        <footer className="foot">
          <div className="foot-inner">
            <p className="foot-mail"><a href={`mailto:${en.contact.email}`}>{en.contact.email}</a></p>
            <ul className="foot-links">
              {en.footer.links.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
            <p className="foot-copy">{en.footer.copy}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
