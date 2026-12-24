# portfolio_2026

One-page freelance portfolio for Clément Geyer, solo freelance web developer working with clients worldwide.

## How this site is built
The site is built by Claude Code from issue-driven instructions. Each GitHub issue describes one piece of work with acceptance criteria; implement issues one at a time.

## Stack
Next.js 15 (App Router, TypeScript, React 19) with `output: "export"` for Vercel. Plain CSS (`src/styles/tokens.css`, `globals.css`), self-hosted fonts from `fonts/` via `next/font/local`. Node 20 (`.nvmrc`).

## Local commands

```
npm install
npm run dev     # dev server at http://localhost:3000
npm run build   # static export in out/
npm start       # serve out/ locally (npx serve out)
npm run lint    # ESLint
npm test        # unit tests, single run (Vitest)
```

## Tests

Unit tests live in `tests/` and run with Vitest (`vitest.config.mts`, `@` alias to `src/`). They cover the EN/FR content, the page metadata and the theme script.

Vitest 5 does not officially support Node 20 (it asks for `^22.12.0 || ^24.0.0 || >=26.0.0`). On Node 20:

- `npm ci` and `npm install` work, with an `EBADENGINE` warning. `@types/node` must stay on 22 or later, otherwise they fail.
- A failing run exits with an error and names the failing tests, but Vitest crashes (`Map.groupBy is not a function`) before printing the reason. To see it, run `npx node@22 node_modules/vitest/vitest.mjs run`.
- If npm 10 crashes with `Cannot read properties of null (reading 'edgesOut')` while changing Vitest, run that install with `npx npm@11 install`.

## Deploying to Vercel

| Setting | Value |
| --- | --- |
| Framework preset | Next.js |
| Build command | `npm run build` |
| Output directory | `out` |
| Node.js version | 20.x |
| `NEXT_PUBLIC_SITE_URL` (optional) | Canonical site URL; defaults to `https://clementgeyer.com` |

`main` is production; work lands in `debug` first and is promoted to `main` by hand. Static SEO assets (`robots.txt`, `sitemap.xml`, `favicon.svg`, `apple-touch-icon.png`, `og.png`) live in `public/` and are copied to `out/`.

## Adding project screenshots and links

1. Drop the image in `public/projects/` (e.g. `public/projects/my-project.png`, about 16:10, optimised).
2. Add or edit the case study in both `src/content/en.ts` and `src/content/fr.ts`:

```ts
{
  // ...label, title, problem, built, result, stack
  image: { src: "/projects/my-project.png", alt: "Describe the screenshot" },
  links: { live: "https://example.com", github: "https://github.com/user/repo" },
}
```

`image` and `links.live` / `links.github` are all optional; omitted ones are not rendered. Keep the EN and FR entries in sync.

## Goals
- Clear one-page structure that converts visitors into client inquiries
- Copy in English and French
- Mobile-first, fast loading
