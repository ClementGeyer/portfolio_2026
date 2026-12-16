# Instructions for Claude

When you work on a GitHub issue:
1. Make the changes on the branch the GitHub Action created for you and push it.
2. Always open a pull request yourself with `gh pr create --base debug`, using a clear title and a body that contains `Closes #<issue number>`.
3. Post the PR link in your issue comment.

## Pull request target

- A pull request must never target `main`. `main` is production, and only Clément promotes `debug` to `main`.
- All issue work lands in `debug`.

## Branch naming

- Branches are created by the GitHub Action as `claude/issue-<number>-<timestamp>`. Keep that name. Do not create or rename branches.
