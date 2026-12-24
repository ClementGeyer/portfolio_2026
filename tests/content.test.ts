import { describe, expect, it } from "vitest";
import { en } from "@/content/en";
import { fr } from "@/content/fr";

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
  it("lists the same number of case studies in both languages", () => {
    expect(en.work.cases.length).toBeGreaterThan(0);
    expect(fr.work.cases).toHaveLength(en.work.cases.length);
  });

  it("lists the same number of concept projects in both languages", () => {
    expect(en.work.concepts.length).toBeGreaterThan(0);
    expect(fr.work.concepts).toHaveLength(en.work.concepts.length);
  });
});
