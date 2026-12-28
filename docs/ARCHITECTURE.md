# Architecture

<!-- How the code is organized and why. Claude updates it in the same PR as the code. Describe the present, replace what is no longer true. -->

## Overview

Next.js app deployed on Vercel: `main` is production, `debug` and pull requests get preview deployments.

Two static pages share one component tree: `/` (English) and `/fr/` (French). Each has its own root layout, which sets `<html lang>`, and renders `SitePage` with its content object.

## Folders

| Path | Content |
| --- | --- |
| `src/app/(en)`, `src/app/(fr)` | Root layout and page of each language |
| `src/app/global-not-found.tsx` | Bilingual 404 page |
| `src/app/fonts.ts`, `fonts/` | Self-hosted fonts and their licenses |
| `src/content/en.ts`, `src/content/fr.ts` | Translated copy, same shape (`types.ts`) |
| `src/content/shared.ts` | What is identical in both languages: email, profiles, agentdock links and tray sample, concept brands |
| `src/components/` | `SitePage` and one component per section, plus the shared ones listed in `docs/DESIGN.md` |
| `src/lib/emailCopier.ts` | Clipboard logic of the copy button, kept out of the component so it can be tested without a DOM |
| `src/styles/tokens.css`, `globals.css` | Design tokens, then all styles |
| `public/projects/agentdock-icon.svg` | agentdock app icon, do not redraw or recolor |

Page order: header, hero with the capabilities strip, `#projects`, `#work` (client work, then concept projects), `#about` (prose, stack, process steps), `#contact`, footer.

## Data & external services

None. The site is fully static and loads nothing from other domains.

## Technical decisions & why

- **The design comes from the approved v1 prototype (issue #74).** In `globals.css`, everything above "Site additions" is the prototype's CSS, unchanged. What the prototype did not cover (focus, skip link, 404, fixes for narrow screens) goes below that line.
- **Light only.** There is no dark theme and no theme script.
- **The language control is two routes, not client state.** `LangSwitcher` links to the other page and adds the current `#hash` on click.
- **Fonts are the Fontsource v5 files**, latin and latin-ext. Loaded weights: Newsreader 400 and 500, Source Sans 3 400, 500 and 600, JetBrains Mono 400 and 500. For another weight, take the file from the same Fontsource major version and add it to `fonts.ts`.
- **The concept previews and the agentdock tray are drawn in CSS**, not screenshots. The tray is exposed to screen readers as one labelled image, because its rows are sample data.
- **Security headers live in `vercel.json`**, for all routes. `output: "export"` ignores `headers()` in `next.config.ts`. `tests/vercelConfig.test.ts` checks them.
- **No Content-Security-Policy.** Next.js writes many inline scripts into each exported page, and their content changes with each build. Fixed hashes in `vercel.json` would break hydration, and nonces need a server.
- **`public/favicon.ico` is a copy of `favicon.svg`** at 16, 32 and 48px, for clients that request `/favicon.ico` without reading the page. It is not listed in the `icons` metadata, so browsers keep using the SVG. If `favicon.svg` changes, regenerate it as uncompressed 32-bit bitmaps, the format `tests/favicon.test.ts` reads. `sharp`, installed with Next.js, can rasterize the SVG but cannot write `.ico` files.
- **`postcss` is forced to `>=8.5.23`** with npm `overrides`, because Next.js 15 depends on 8.4.31, which has known vulnerabilities. Remove the override once Next.js depends on a fixed version.
- **`npm run lint` runs `eslint .`**, because `next lint` is removed in Next.js 16.

## Pitfalls

<!-- Things that cost time once and that the next Claude should know. -->

- `tsconfig.json` keeps JSX for Next.js to compile, so `vitest.config.mts` sets `oxc.jsx`. Without it, tests that render components fail to parse.
- Link to production domains only. Vercel URLs containing `-git-` are previews; `tests/page.test.tsx` rejects them.
- A grid column of `1fr` does not shrink below its content. The agentdock card needs `min-width: 0` on its two halves, or the tray is cut off at 360px.
- `eslint .` also checks generated files. `next-env.d.ts` only exists after a build or `npm run dev` and fails lint, so it is ignored in `eslint.config.mjs`. CI lints before building and would not catch this.
- npm 10 (shipped with Node.js 22) can strip the `libc` fields from `package-lock.json` when it rewrites it. If the diff shows that, restore the lockfile and run `npx npm@11 install --package-lock-only`.
