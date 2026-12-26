export type Locale = "en" | "fr";

export interface NavLink {
  href: string;
  label: string;
}

export interface TextBlock {
  title: string;
  text: string;
}

export interface LabelledValue {
  label: string;
  value: string;
}

export interface CaseStudy {
  /** Kind of engagement, shown above the dates. */
  engagement: string;
  period: string;
  title: string;
  text: string;
  result: string;
  stack: string;
}

export interface Concept {
  /** Fictional brand name, the same in both languages. */
  name: string;
  href: string;
  /** Domain shown in the preview bar. */
  host: string;
  /** Selects the preview colors: `.plate-preview.<theme>` in globals.css. */
  theme: "velo" | "maison" | "northbeam";
  swatches: string[];
  tagline: string;
  title: string;
  text: string;
}

/** Labels may end with " ↗": ExternalLink renders the arrow and hides it from screen readers. */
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
  /** Read by screen readers after the label of a link that leaves the site. */
  newTabLabel: string;
  nav: { ariaLabel: string; links: NavLink[]; langLabel: string };
  hero: {
    status: string;
    title: string;
    lead: string;
    stack: string;
    cta: string;
    secondary: string;
    facts: LabelledValue[];
    profilesLabel: string;
    capabilities: TextBlock[];
  };
  personal: {
    eyebrow: string;
    title: string;
    note: string;
    agentdock: {
      badge: string;
      subtitle: string;
      text: string;
      detail: string;
      websiteLabel: string;
      githubLabel: string;
      specimenCaption: string;
    };
  };
  work: {
    eyebrow: string;
    title: string;
    note: string;
    resultLabel: string;
    cases: CaseStudy[];
  };
  concepts: { title: string; note: string; liveLabel: string; items: Concept[] };
  about: {
    eyebrow: string;
    title: string;
    note: string;
    paragraphs: string[];
    stack: LabelledValue[];
    steps: TextBlock[];
  };
  contact: {
    eyebrow: string;
    title: string;
    note: string;
    copyLabel: string;
    copiedLabel: string;
    facts: LabelledValue[];
    linksLabel: string;
  };
  footer: { copy: string };
  notFound: {
    title: string;
    text: string;
    backLabel: string;
    frTitle: string;
    frText: string;
    frBackLabel: string;
  };
}
