import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { en } from "@/content/en";
import { fr } from "@/content/fr";
import { AGENTDOCK, EMAIL, PROFILES, X, X_HANDLE } from "@/content/shared";

/** Lists every leaf of a content object as [path, value], e.g. ["work.cases.0.title", "…"]. */
function leaves(value: unknown, path = ""): [string, unknown][] {
  if (value === null || typeof value !== "object") return [[path, value]];
  return Object.entries(value).flatMap(([key, child]) => leaves(child, path ? `${path}.${key}` : key));
}

describe("content routing", () => {
  it("serves English at / and points to French as the alternate", () => {
    expect(en.locale).toBe("en");
    expect(en.path).toBe("/");
    expect(en.altPath).toBe("/fr/");
  });

  it("serves French at /fr/ and points to English as the alternate", () => {
    expect(fr.locale).toBe("fr");
    expect(fr.path).toBe("/fr/");
    expect(fr.altPath).toBe("/");
  });
});

describe("bilingual parity", () => {
  it("has the same entries in both languages, list items included", () => {
    expect(leaves(fr).map(([path]) => path)).toEqual(leaves(en).map(([path]) => path));
  });

  it.each([en, fr])("has no empty string in $locale", (c) => {
    expect(leaves(c).filter(([, value]) => typeof value !== "string" || value.trim() === "")).toEqual([]);
  });

  it("keeps links, stacks and concept previews identical in both languages", () => {
    const shared = (c: typeof en) => ({
      nav: c.nav.links.map((l) => l.href),
      stacks: c.work.cases.map((k) => k.stack),
      concepts: c.concepts.items.map(({ name, href, host, theme, swatches }) => ({ name, href, host, theme, swatches })),
    });
    expect(shared(fr)).toEqual(shared(en));
  });

  it("translates the texts instead of repeating the English ones", () => {
    const texts = (c: typeof en) => [
      c.hero.title, c.hero.lead, c.hero.stack, c.personal.agentdock.text, c.contact.title,
      ...c.work.cases.map((k) => k.text), ...c.concepts.items.map((k) => k.text), ...c.about.paragraphs,
    ];
    const english = new Set(texts(en));
    expect(texts(fr).filter((t) => english.has(t))).toEqual([]);
  });
});

describe("agentdock", () => {
  it("links to the production site and to the repository", () => {
    expect(AGENTDOCK.website).toBe("https://agentdock-web-ten.vercel.app");
    expect(AGENTDOCK.github).toBe("https://github.com/ClementGeyer/agentdock");
  });

  it("uses an icon that exists in public/", () => {
    expect(AGENTDOCK.icon.src).toBe("/projects/agentdock-icon.svg");
    const file = join(process.cwd(), "public", AGENTDOCK.icon.src);
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(file, "utf8")).toContain('viewBox="0 0 512 512"');
  });
});

describe("contact details", () => {
  it("uses the public address and profiles", () => {
    expect(EMAIL).toBe("cge.devpro@gmail.com");
    expect(PROFILES.map((p) => p.label)).toEqual(["GitHub", "X", "LinkedIn", "Malt"]);
    expect(PROFILES.every((p) => p.href.startsWith("https://"))).toBe(true);
  });

  it("uses the current X handle, in the text and in the link", () => {
    expect(X_HANDLE).toBe("@clem_cc0");
    expect(X.href).toBe("https://x.com/clem_cc0");
    expect(PROFILES).toContain(X);
  });
});
