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
  stack: string[];
  image?: { src: string; alt: string };
  links?: { live?: string; github?: string };
}

export interface Step {
  title: string;
  text: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface ContactLink extends NavLink {
  /** Short public handle shown next to the label. */
  handle?: string;
  icon?: "github" | "linkedin" | "malt";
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
  nav: { ariaLabel: string; links: NavLink[]; contact: string; langLabel: string; themeLabel: string };
  hero: {
    pill: string;
    title: string;
    subline: string;
    stack: string;
    cta: string;
    secondary: string;
    facts: { label: string; value?: string; links?: NavLink[] }[];
  };
  services: { eyebrow: string; title: string; cards: { title: string; text: string; footer: string }[] };
  stack: { eyebrow: string; title: string; rows: { label: string; chips: string[] }[] };
  work: {
    eyebrow: string;
    title: string;
    stackLabel: string;
    liveLabel: string;
    newTabLabel: string;
    githubLabel: string;
    cases: CaseStudy[];
    conceptTitle: string;
    conceptNote: string;
    concepts: CaseStudy[];
    personalTitle: string;
    personalNote: string;
    personals: CaseStudy[];
    more: string;
    ctaLine: string;
    cta: string;
  };
  how: { eyebrow: string; title: string; steps: Step[] };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    card: { title: string; rows: { label: string; value?: string; links?: NavLink[] }[] };
  };
  contact: {
    eyebrow: string;
    title: string;
    email: string;
    note: string;
    locationLabel: string;
    where: string;
    clockLabel: string;
    languages: string;
    copyLabel: string;
    copiedLabel: string;
    links: ContactLink[];
  };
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
