# Instructions for Claude

When you work on a GitHub issue:
1. Make the changes on the branch the GitHub Action created for you and push it.
2. Once the work is complete, open a pull request yourself with `gh pr create --base debug`, using a clear title and a body that contains `Closes #<issue number>`. If the work is unfinished, open it as a draft (`gh pr create --base debug --draft`) and only mark it ready when it is complete.
3. Post the PR link in your issue comment.

One branch and one PR per issue.

## Pull request target

- A pull request must never target `main`. `main` is production, and only Clément promotes `debug` to `main`.
- All issue work lands in `debug`.

## Auto-merge into debug

- Your PRs into `debug` are squash-merged automatically as soon as all checks (including claude-review and Cloudflare Pages) pass on the PR's head commit. Draft PRs are never auto-merged.
- Because a green PR merges without human review, open a non-draft PR only when the work is complete and ready for staging.
- If the work is unfinished or needs Clément's input, open the PR as a draft.
- Nothing is auto-merged into `main`. Only Clément promotes `debug` to `main`, by hand.

## Branch naming

- Branches are created by the GitHub Action as `claude/issue-<number>-<timestamp>`. Keep that name. Do not create or rename branches.
