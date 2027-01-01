#!/usr/bin/env bash
set -euo pipefail

BASE="${1:?base ref required}"
HEAD="${2:?head ref required}"
MAX_LINES="${3:-800}"

# Exclude lockfiles, snapshots, and generated assets from line-count budget.
TOTAL=$(git diff --numstat "$BASE" "$HEAD" -- .   ':!package-lock.json' ':!**/package-lock.json'   ':!Cargo.lock' ':!**/Cargo.lock'   ':!*.snap' ':!**/__snapshots__/**'   | awk '$1 != "-" && $2 != "-" { s += $1 + $2 } END { print s + 0 }')

if [ "$TOTAL" -gt "$MAX_LINES" ]; then
  echo "::error::PR changes $TOTAL non-generated lines (limit: $MAX_LINES). Split into smaller PRs per issue, or ask the owner to apply the 'size-ok' label if a large change is unavoidable."
  echo "Largest changed files:"
  git diff --numstat "$BASE" "$HEAD" -- .     ':!package-lock.json' ':!**/package-lock.json'     ':!Cargo.lock' ':!**/Cargo.lock'     ':!*.snap' ':!**/__snapshots__/**'     | awk '$1 != "-" && $2 != "-" { printf "%6d  %s\n", $1 + $2, $3 }'     | sort -rn | head -n 5
  exit 1
fi

echo "PR size OK: $TOTAL / $MAX_LINES non-generated lines."
