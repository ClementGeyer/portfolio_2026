import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { en } from "@/content/en";
import { fr } from "@/content/fr";

// SITE_URL is read from the environment when the module loads, so each test imports a fresh copy.
async function loadMetadata(siteUrl: string | undefined) {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", siteUrl);
  return import("@/app/metadata");
}

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("SITE_URL", () => {
  it("falls back to the production domain when NEXT_PUBLIC_SITE_URL is unset", async () => {
    const { SITE_URL } = await loadMetadata(undefined);
    expect(SITE_URL).toBe("https://clementgeyer.com");
  });

  it("uses NEXT_PUBLIC_SITE_URL when it is set", async () => {
    const { SITE_URL, buildMetadata } = await loadMetadata("https://preview.example.com");
    expect(SITE_URL).toBe("https://preview.example.com");
    expect(buildMetadata(en).metadataBase).toEqual(new URL("https://preview.example.com"));
  });
});

describe("buildMetadata", () => {
  it.each([en, fr])("sets the canonical path and language alternates for $locale", async (content) => {
    const { buildMetadata } = await loadMetadata(undefined);
    const { alternates } = buildMetadata(content);
    expect(alternates?.canonical).toBe(content.path);
    expect(alternates?.languages).toEqual({ en: "/", fr: "/fr/", "x-default": "/" });
  });
});
