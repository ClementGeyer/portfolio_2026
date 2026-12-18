export type Locale = "en" | "fr";

export interface CaseStudy {
  label: string;
  title: string;
  problemHeading: string;
  problem: string;
  builtHeading: string;
  built: string;
  resultHeading: string;
  result: string;
  stack: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface SiteContent {
  locale: Locale;
  /** Path of this page, with trailing slash. */
  path: string;
  /** Path of the other-language page. */
  altPath: string;
  ogLocale: string;
  ogLocaleAlternate: string;
  meta: { title: string; description: string };
  skipLink: string;
  nav: { ariaLabel: string; links: NavLink[]; contact: string; langLabel: string };
  hero: {
    title: string;
    subline: string;
    cta: string;
    secondary: string;
    proof: string;
    languagesLabel: string;
    languages: string;
  };
  work: {
    title: string;
    cases: CaseStudy[];
    more: string;
    ctaLine: string;
    cta: string;
  };
  how: { title: string; steps: Step[] };
  about: { title: string; paragraphs: string[] };
  contact: { title: string; email: string; reply: string; where: string };
  footer: { copy: string; links: NavLink[] };
  notFound: {
    title: string;
    text: string;
    backLabel: string;
    frTitle: string;
    frText: string;
    frBackLabel: string;
  };
}
