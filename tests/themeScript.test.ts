import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";
import { themeScript } from "@/app/themeScript";

/** Runs the inline script against minimal browser globals and returns the theme it sets. */
function resolveTheme(getItem: () => string | null, prefersDark: boolean) {
  const dataset: { theme?: string } = {};
  runInNewContext(themeScript, {
    localStorage: { getItem },
    matchMedia: () => ({ matches: prefersDark }),
    document: { documentElement: { dataset } },
  });
  return dataset.theme;
}

describe("themeScript", () => {
  it("applies the stored theme over the OS preference", () => {
    expect(resolveTheme(() => "light", true)).toBe("light");
    expect(resolveTheme(() => "dark", false)).toBe("dark");
  });

  it("follows the OS preference when nothing valid is stored", () => {
    expect(resolveTheme(() => null, true)).toBe("dark");
    expect(resolveTheme(() => null, false)).toBe("light");
    expect(resolveTheme(() => "blue", true)).toBe("dark");
  });

  it("falls back to light when storage is unavailable", () => {
    const blocked = () => {
      throw new Error("storage blocked");
    };
    expect(resolveTheme(blocked, true)).toBe("light");
  });
});
