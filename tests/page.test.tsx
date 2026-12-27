import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import SitePage from "@/components/SitePage";
import { en } from "@/content/en";
import { fr } from "@/content/fr";
import { EMAIL } from "@/content/shared";

const pages = [
  { locale: "en", c: en, html: renderToStaticMarkup(<SitePage c={en} />) },
  { locale: "fr", c: fr, html: renderToStaticMarkup(<SitePage c={fr} />) },
];

const matches = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map((m) => m[1]);
/** Opening tags of the links to `href`. */
const linksTo = (html: string, href: string) => matches(html, /(<a [^>]*>)/g).filter((tag) => tag.includes(`href="${href}"`));
/** Visible text, as a reader sees it. */
const text = (html: string) =>
  html
    .replace(/<span class="sr-only">.*?<\/span>/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&");

describe.each(pages)("home page ($locale)", ({ locale, c, html }) => {
  it("lays out the sections in the approved order", () => {
    expect(matches(html, /<section id="([^"]+)"/g)).toEqual(["projects", "work", "about", "contact"]);
    for (const landmark of ["header", "nav", "main", "footer"]) {
      expect(matches(html, new RegExp(`(<${landmark}[ >])`, "g"))).toHaveLength(1);
    }
  });

  it("has one h1 and never skips a heading level", () => {
    const levels = matches(html, /<h([1-6])/g).map(Number);
    expect(levels.filter((l) => l === 1)).toHaveLength(1);
    expect(levels[0]).toBe(1);
    levels.slice(1).forEach((level, i) => expect(level - levels[i]).toBeLessThanOrEqual(1));
  });

  it("points every in-page link to an existing target", () => {
    const targets = matches(html, /href="#([^"]+)"/g).filter((id) => id !== "top"); // browsers handle #top themselves
    expect(targets.length).toBeGreaterThan(0);
    for (const id of targets) expect(html).toContain(`id="${id}"`);
  });

  it("shows the copy of its language", () => {
    const visible = text(html);
    for (const s of [
      c.hero.title, c.hero.stack, ...c.hero.capabilities.map((k) => k.title),
      c.personal.title, c.personal.agentdock.text, c.personal.agentdock.websiteLabel, c.personal.agentdock.specimenCaption,
      ...c.work.cases.flatMap((k) => [k.engagement, k.period, k.title, k.result, k.stack]),
      ...c.concepts.items.flatMap((k) => [k.name, k.tagline, k.title, k.host]), c.concepts.liveLabel,
      ...c.about.paragraphs, ...c.about.stack.map((k) => k.value), ...c.about.steps.map((k) => k.title),
      c.contact.title, c.contact.copyLabel, c.footer.copy,
    ]) expect(visible).toContain(s);
  });

  it("marks its own language and links to the other one", () => {
    const [current, other] = locale === "en" ? ["EN", "/fr/"] : ["FR", "/"];
    expect(html).toContain(`<span class="lang-btn active" aria-current="true">${current}</span>`);
    expect(matches(html, /<a class="lang-btn" href="([^"]+)"/g)).toEqual([other]);
  });

  it("shows the agentdock card with its icon and both links", () => {
    expect(html).toMatch(/<img [^>]*src="\/projects\/agentdock-icon\.svg"[^>]*width="68" height="68"/);
    expect(linksTo(html, "https://agentdock-web-ten.vercel.app")).toHaveLength(1);
    expect(linksTo(html, "https://github.com/ClementGeyer/agentdock")).toHaveLength(1);
    expect(html).toContain('aria-label="agentdock desktop tray preview"');
  });

  it("links to the three concept sites", () => {
    for (const href of ["https://velo-noir.vercel.app", "https://maison-verre-studio.vercel.app", "https://northbeam-portal-nu.vercel.app"]) {
      expect(linksTo(html, href)).toHaveLength(1);
    }
  });

  it("opens external links in a new tab, safely, and never links to a preview deployment", () => {
    const external = matches(html, /(<a [^>]*href="https:[^>]*>)/g);
    expect(external.length).toBeGreaterThan(0);
    for (const tag of external) {
      expect(tag).toContain('target="_blank"');
      expect(tag).toContain('rel="noopener noreferrer"');
      expect(tag).not.toContain("-git-");
    }
  });

  it("offers the email address as a link in the hero, the contact band and the footer", () => {
    expect(linksTo(html, `mailto:${EMAIL}`)).toHaveLength(3);
  });

  it("shows the X handle in the hero and links to the same X profile everywhere", () => {
    expect(text(html)).toContain("X @clem_cc0 ↗");
    // Hero link, hero profiles row, contact band and footer.
    expect(matches(html, /href="(https:\/\/(?:x|twitter)\.com\/[^"]*)"/g)).toEqual(Array(4).fill("https://x.com/clem_cc0"));
  });
});
