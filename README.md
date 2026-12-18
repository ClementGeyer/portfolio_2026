# portfolio_2026

One-page freelance portfolio for Clément Geyer, solo freelance web developer working with clients worldwide.

## How this site is built
The site is built by Claude Code from issue-driven instructions. Each GitHub issue describes one piece of work with acceptance criteria; implement issues one at a time.

## Stack
Next.js 15 (App Router, TypeScript, React 19) with `output: "export"` for Cloudflare Pages. Plain CSS (`src/styles/tokens.css`, `globals.css`), self-hosted fonts from `fonts/` via `next/font/local`. Node 20 (`.nvmrc`).

```
npm install
npm run build   # static site in out/
```

## Goals
- Clear one-page structure that converts visitors into client inquiries
- Copy in English and French
- Mobile-first, fast loading
