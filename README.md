# portfolio_2026

One-page freelance portfolio for Clément Geyer, solo freelance web developer working with clients worldwide.

## How this site is built
The site is built by Claude Code from issue-driven instructions. Each GitHub issue describes one piece of work with acceptance criteria; implement issues one at a time.

## Stack
Next.js 15 (App Router, TypeScript, React 19) with `output: "export"` for Cloudflare Pages. Plain CSS (`src/styles/tokens.css`, `globals.css`), self-hosted fonts from `fonts/` via `next/font/local`. Node 20 (`.nvmrc`).

## Local commands

```
npm install
npm run dev     # dev server at http://localhost:3000
npm run build   # static export in out/
npm start       # serve out/ locally (npx serve out)
```

## Deploying to Cloudflare Pages

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node.js version | 20 (`NODE_VERSION=20`, also set in `.nvmrc`) |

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
