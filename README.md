# portfolio_2026

One-page freelance portfolio for Clément Geyer, solo freelance web developer working with clients worldwide.

## How this site is built
The site is built by Claude Code from issue-driven instructions. Each GitHub issue describes one piece of work with acceptance criteria; implement issues one at a time.

## Stack
Next.js 15 (App Router, TypeScript, React 19) with `output: "export"` for Vercel. Plain CSS (`src/styles/tokens.css`, `globals.css`), self-hosted fonts from `fonts/` via `next/font/local`. Node 22 (`.nvmrc`).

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

Unit tests live in `tests/` and run with Vitest (`vitest.config.mts`, `@` alias to `src/`). They cover the EN/FR content, the rendered home pages, the copy button, the page metadata, the favicon and the security headers.

## Deploying to Vercel

| Setting | Value |
| --- | --- |
| Framework preset | Next.js |
| Build command | `npm run build` |
| Output directory | `out` |
| Node.js version | 22.x |
| `NEXT_PUBLIC_SITE_URL` (optional) | Canonical site URL; defaults to `https://clementgeyer.com` |

`main` is production; work lands in `debug` first and is promoted to `main` by hand. Static SEO assets (`robots.txt`, `sitemap.xml`, `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `og.png`) live in `public/` and are copied to `out/`.

HTTP security headers are set in `vercel.json`, because a static export ignores headers from `next.config.ts`. `npm start` does not send them.

## Editing the content

- Translated texts: `src/content/en.ts` and `src/content/fr.ts`. Change both; the tests fail if an entry exists in only one language.
- Email, profile links, agentdock links and concept site links: `src/content/shared.ts`, used by both languages.
- A new concept project needs its brand in `shared.ts`, its texts in both languages and its preview colors in `globals.css` (`.plate-preview.<theme>`).

## Goals
- Clear one-page structure that converts visitors into client inquiries
- Copy in English and French
- Mobile-first, fast loading
