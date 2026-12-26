# Architecture

<!-- How the code is organized and why. Claude updates it in the same PR as the code. Describe the present, replace what is no longer true. -->

## Overview

Next.js app deployed on Vercel: `main` is production, `debug` and pull requests get preview deployments.

## Folders

TBD

## Data & external services

TBD

## Technical decisions & why

- **Security headers live in `vercel.json`**, for all routes. `output: "export"` ignores `headers()` in `next.config.ts`. `tests/vercelConfig.test.ts` checks them.
- **No Content-Security-Policy.** Next.js writes many inline scripts into each exported page, besides the theme script, and their content changes with each build. Fixed hashes in `vercel.json` would break hydration, and nonces need a server.
- **`postcss` is forced to `>=8.5.23`** with npm `overrides`, because Next.js 15 depends on 8.4.31, which has known vulnerabilities. Remove the override once Next.js depends on a fixed version.
- **`npm run lint` runs `eslint .`**, because `next lint` is removed in Next.js 16.

## Pitfalls

<!-- Things that cost time once and that the next Claude should know. -->

- `eslint .` also checks generated files. `next-env.d.ts` only exists after a build or `npm run dev` and fails lint, so it is ignored in `eslint.config.mjs`. CI lints before building and would not catch this.
- npm 10 (shipped with Node.js 22) can strip the `libc` fields from `package-lock.json` when it rewrites it. If the diff shows that, restore the lockfile and run `npx npm@11 install --package-lock-only`.
