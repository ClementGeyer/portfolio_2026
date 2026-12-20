"use client";

import type { SiteContent } from "@/content/types";

function UkFlag() {
  return (
    <svg className="flag" width="16" height="11" viewBox="0 0 60 30" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 60,30 M60,0 0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 60,30 M60,0 0,30" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0v30M0,15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0v30M0,15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

function FrFlag() {
  return (
    <svg className="flag" width="16" height="11" viewBox="0 0 3 2" aria-hidden="true" focusable="false">
      <rect width="1" height="2" fill="#0055A4" />
      <rect x="1" width="1" height="2" fill="#fff" />
      <rect x="2" width="1" height="2" fill="#EF4135" />
    </svg>
  );
}

/** EN / FR switch with inline SVG flags. Keeps the current #hash when navigating between languages. */
export default function LangSwitcher({ c }: { c: SiteContent }) {
  const en = c.locale === "en";
  const keepHash = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const hash = window.location.hash;
    if (!hash || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    window.location.assign(e.currentTarget.getAttribute("href")!.split("#")[0] + hash);
  };
  return (
    <span className="lang" role="group" aria-label={c.nav.langLabel}>
      {en ? (
        <span aria-current="true"><UkFlag />EN</span>
      ) : (
        <a href="/" hrefLang="en" lang="en" data-lang-switch onClick={keepHash}><UkFlag />EN</a>
      )}
      <span className="lang-sep" aria-hidden="true">/</span>
      {en ? (
        <a href="/fr/" hrefLang="fr" lang="fr" data-lang-switch onClick={keepHash}><FrFlag />FR</a>
      ) : (
        <span aria-current="true"><FrFlag />FR</span>
      )}
    </span>
  );
}
