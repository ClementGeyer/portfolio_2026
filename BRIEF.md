# Brief

<!-- One page max. Filled by Grok Bot, validated by Clément. Replace what is no longer true, do not append history. -->

## Project goal & audience

One-page bilingual (English and French) freelance portfolio for Clément Geyer, solo freelance web developer targeting international and French-speaking clients. Primary goal: present real work and concept showcases clearly and convert visitors into direct client inquiries.

## Stack

Next.js 15 (`^15.5.0`, App Router, `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`, `experimental.globalNotFound: true`), React 19, TypeScript 5, ESLint 9 (`eslint-config-next`), plain CSS (`src/styles/tokens.css`, `globals.css`), self-hosted fonts via `next/font/local`, Node.js 20 (`.nvmrc`), hosted on Vercel (`npm run build`, output `out`, `NEXT_PUBLIC_SITE_URL` defaulting to `https://clementgeyer.com`).

## Current priorities, in order

1. Keep EN (`src/content/en.ts`) and FR (`src/content/fr.ts`) content, theme toggle (light/dark), and concept project links/screenshots in sync before promoting `debug` to `main`.
2. Connect `clementgeyer.com` on Vercel once the domain is registered.

## Decisions made & why

- Plain, factual copy (validated 2026-12-16): Hero `h1` is `"Freelance web developer"` (EN) / `"Développeur web freelance"` (FR). Copy stays direct and concrete without marketing hype.
- Static export on Vercel: Migrated off Cloudflare Pages to Vercel with `output: "export"` for simple static hosting.
- Branch discipline: All automated work lands on `debug`; `main` is production and promoted manually by Clément only.
- Bilingual parity: Every content or UI change must be mirrored in both `src/content/en.ts` and `src/content/fr.ts` (`/` and `/fr/`).

## What I do not want

- Catchy marketing taglines, filler copy, or unverified claims.
- Automated PRs or merges targeting `main`.
- Cloudflare Pages references or checks re-introduced into workflows or docs.
- Unnecessary UI libraries, runtime trackers, or unapproved external assets.
