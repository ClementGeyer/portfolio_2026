import type { Concept, NavLink } from "./types";

/** Everything that is identical in both languages: addresses, links, brand names and the agentdock specimen. */

export const BRAND = { name: "Clément Geyer", tag: "FR · CET" };

export const EMAIL = "cge.devpro@gmail.com";

export const GITHUB: NavLink = { href: "https://github.com/ClementGeyer", label: "GitHub" };
export const X: NavLink = { href: "https://x.com/clem_cc0", label: "X" };
export const X_HANDLE = "@clem_cc0";

export const PROFILES: NavLink[] = [
  GITHUB,
  X,
  { href: "https://www.linkedin.com/in/cl%C3%A9ment-geyer-1445a8200/", label: "LinkedIn" },
  { href: "https://www.malt.fr/profile/clementgeyer", label: "Malt" },
];

export const AGENTDOCK = {
  name: "agentdock",
  year: "2026",
  icon: { src: "/projects/agentdock-icon.svg", alt: "agentdock app icon" },
  // Production domain of the Vercel project. Never use a "-git-" preview URL here.
  website: "https://agentdock-web-ten.vercel.app",
  github: "https://github.com/ClementGeyer/agentdock",
  stack: "Open source · Tauri · Rust · React · TypeScript · Windows & macOS",
  specimen: {
    label: "agentdock desktop tray preview",
    count: "3 repos · local",
    rows: [
      { repo: "ClementGeyer/agentdock", agent: "Claude Code · PR #42", status: "Needs review", tone: "waiting" },
      { repo: "ClementGeyer/portfolio_2026", agent: "Claude Code · debug", status: "Running", tone: "running" },
      { repo: "ClementGeyer/velo-noir", agent: "Codex · PR #19", status: "Merged", tone: "merged" },
    ],
    waiting: "1 waiting",
    running: "1 running",
  },
};

export const CONCEPT_YEAR = "2026";

type ConceptBrand = Pick<Concept, "name" | "href" | "host" | "theme" | "swatches">;

export const VELO_NOIR: ConceptBrand = {
  name: "Velo Noir",
  href: "https://velo-noir.vercel.app",
  host: "velo-noir.vercel.app",
  theme: "velo",
  swatches: ["#2A2C30", "#8E4A2D", "#D8D0C2"],
};

export const MAISON_VERRE: ConceptBrand = {
  name: "Maison Verre",
  href: "https://maison-verre-studio.vercel.app",
  host: "maison-verre-studio.vercel.app",
  theme: "maison",
  swatches: ["#9C3D1E", "#C8B89E", "#26211B"],
};

export const NORTHBEAM: ConceptBrand = {
  name: "Northbeam",
  href: "https://northbeam-portal-nu.vercel.app",
  host: "northbeam-portal-nu.vercel.app",
  theme: "northbeam",
  swatches: ["#161B26", "#3B66F5", "#CBD5E1"],
};
