# Instructions for Claude

@BRIEF.md

`BRIEF.md` says what Clément wants. Read it before coding, and use it to settle anything the issue leaves open. Never edit it while working on an issue: it only changes when Clément asks for it directly in a chat, through the `grokteam` skill.

You start with no memory of earlier conversations or issues. What you know is in this repo and in the issue; what the next Claude needs to know, you must write down here too.

## Shared docs

Read the ones that apply to the task before coding:

| File | Read it when | Who changes it |
| --- | --- | --- |
| `docs/ARCHITECTURE.md` | you touch code | you, in the same PR as the code |
| `docs/DESIGN.md` | you touch anything visible | the design role; you only add components you create to "Components to reuse" |
| `docs/MARKETING.md` | you write text visitors can read, or SEO | the marketing role |

`BRIEF.md` wins if they disagree. `TBD` means not decided yet: make a simple, reversible choice and mention it in the PR, or follow "When you are blocked" if it is really Clément's call. Never invent figures, testimonials or clients.

## Working on an issue

1. Read the issue, its comments and the docs it names. If it contradicts `BRIEF.md`, or a decision only Clément can make is missing, do not code: follow "When you are blocked".
2. Make the changes on the branch the GitHub Action created for you. Stay within the scope of the issue.
3. Add or update tests for the behavior you change.
4. If `package.json` exists, run `npm run lint`, the tests and `npm run build`, and fix what fails.
5. Push, then always open the pull request yourself with `gh pr create --base debug` before finishing (clear title, body containing `Closes #<issue number>` and the choices you made) — never stop at a `quick_pull` / `Create PR` link.
6. Post the PR link in your issue comment.

One branch and one PR per issue. Keep the branch name the Action gave you (`claude/issue-<number>-<timestamp>`).

## When you are blocked

- Nothing worth keeping yet: explain what is missing in a comment, then run `gh issue edit <number> --remove-label in-progress --add-label blocked`.
- Partial work: push it and open the PR with `--draft`, saying what you need.

You cannot modify `.github/workflows/`. If an issue needs it, give the exact change in a comment and mark the issue blocked.

## Branches and merging

- A pull request must never target `main`. `main` is production, and only Clément promotes `debug` to `main`, by hand.
- A non-draft PR into `debug` is squash-merged with no human review once `ci`, `claude-review` and any deployment check (including Vercel) pass and no review comment is open. Draft PRs are never auto-merged.
- Open a non-draft PR only when the work is complete. If the work is unfinished or needs Clément's input, open a `--draft` PR (`gh pr create --base debug --draft`) and mark it ready only when complete.

## Code

- The stack is always Next.js, deployed on Vercel. Do not propose or introduce another framework or host. Check the Next.js version in `package.json` and follow the docs for that version.
- Vercel deploys `main` to production and builds a preview for each PR. A failed Vercel build blocks the merge like a failed test. If it fails because an environment variable is missing in Vercel, only Clément can add it: name it and mark the issue blocked.
- When you scaffold the project, add `lint`, `test` and `build` scripts to `package.json` and commit the lockfile: CI fails if one is missing. `test` must run once and exit, with at least one real test.
- Never commit secrets. List environment variables in `.env.example`, without values. The build must pass without the real ones.
- Document commands in `README.md`, and structure, technical decisions and pitfalls in `docs/ARCHITECTURE.md`, as they appear.

## Security & testing standards

- Validate external and API inputs with Zod or a strict schema, and return safe errors that do not leak internals.
- Keep secrets server-only: never expose them through `NEXT_PUBLIC_` variables and never commit a `.env` file.
- Add behavioral tests for the happy path and for edge or error cases, and make `lint`, `test`, and `build` pass.
