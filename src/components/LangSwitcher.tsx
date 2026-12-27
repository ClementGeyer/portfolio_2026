"use client";

import type { Locale } from "@/content/types";

const LANGUAGES: { locale: Locale; href: string; label: string }[] = [
  { locale: "en", href: "/", label: "EN" },
  { locale: "fr", href: "/fr/", label: "FR" },
];

/** Segmented EN / FR control. The other language is a link to its own page and keeps the current #hash. */
export default function LangSwitcher({ current, label }: { current?: Locale; label: string }) {
  const keepHash = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const { hash } = window.location;
    if (!hash || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    window.location.assign(e.currentTarget.getAttribute("href") + hash);
  };
  return (
    <div className="lang-toggle" role="group" aria-label={label}>
      {LANGUAGES.map((l) =>
        l.locale === current ? (
          <span key={l.locale} className="lang-btn active" aria-current="true">{l.label}</span>
        ) : (
          <a key={l.locale} className="lang-btn" href={l.href} hrefLang={l.locale} lang={l.locale} onClick={keepHash}>{l.label}</a>
        ),
      )}
    </div>
  );
}
