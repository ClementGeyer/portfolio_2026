import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

const BUILTIN_ENV = new Set([
  "NODE_ENV",
  "CI",
  "VERCEL",
  "VERCEL_ENV",
  "VERCEL_URL",
  "NEXT_RUNTIME",
  "PORT",
  "TZ",
]);

function walk(dir: string, out: string[] = []): string[] {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".next" || name === "__tests__") continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|js|mjs)$/.test(name) && !/\.test\./.test(name)) out.push(full);
  }
  return out;
}

test("every process.env variable used in app code is documented in .env.example", () => {
  expect(existsSync(".env.example"), "Missing .env.example at repo root").toBe(true);
  const documented = new Set(
    readFileSync(".env.example", "utf8")
      .split(/\r?\n/)
      .map((line) => line.match(/^\s*#?\s*([A-Z][A-Z0-9_]+)\s*=/)?.[1])
      .filter((v): v is string => Boolean(v)),
  );

  const used = new Set<string>();
  for (const root of ["src", "app", "lib", "components"]) {
    for (const file of walk(root)) {
      const content = readFileSync(file, "utf8");
      for (const [, name] of content.matchAll(/\bprocess\.env\.([A-Z][A-Z0-9_]+)/g)) {
        if (!BUILTIN_ENV.has(name)) used.add(name);
      }
    }
  }

  const missing = [...used].filter((name) => !documented.has(name)).sort();
  expect(missing, `Add these env vars to .env.example: ${missing.join(", ")}`).toEqual([]);
});
