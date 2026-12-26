import { describe, expect, it } from "vitest";
import vercelConfig from "../vercel.json";

/** Returns the headers vercel.json applies to a path. Sources are anchored like Vercel does. */
function headersFor(path: string) {
  return Object.fromEntries(
    vercelConfig.headers
      .filter(({ source }) => new RegExp(`^${source}$`).test(path))
      .flatMap(({ headers }) => headers.map(({ key, value }) => [key, value])),
  );
}

describe("vercel.json security headers", () => {
  it.each(["/", "/fr/", "/missing-page/", "/og.png", "/_next/static/chunks/main.js"])(
    "applies every security header to %s",
    (path) => {
      expect(headersFor(path)).toEqual({
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
      });
    },
  );
});
