import type { SiteContent } from "@/content/types";

export default function LangSwitch({ c }: { c: SiteContent }) {
  const en = c.locale === "en";
  return (
    <span className="lang" role="group" aria-label={c.nav.langLabel}>
      {en ? (
        <span aria-current="true">EN</span>
      ) : (
        <a href="/" hrefLang="en" lang="en" data-lang-switch>EN</a>
      )}
      <span aria-hidden="true">/</span>
      {en ? (
        <a href="/fr/" hrefLang="fr" lang="fr" data-lang-switch>FR</a>
      ) : (
        <span aria-current="true">FR</span>
      )}
    </span>
  );
}
