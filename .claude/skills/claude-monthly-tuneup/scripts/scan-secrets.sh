#!/usr/bin/env bash
# Look for leaked credentials in every commit on every fetched branch, and in
# uncommitted files. Prints locations only, never the secret itself.
# Exit codes: 0 = clean, 1 = something found, 2 = the scan could NOT run.
set -uo pipefail

PATTERN='sk-ant-[A-Za-z0-9_-]{20,}|sk-(proj-)?[A-Za-z0-9_-]{32,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|(AKIA|ASIA)[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35}|xox[baprs]-[0-9A-Za-z-]{10,}|cw_live_[A-Za-z0-9]{8,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|eyJ[A-Za-z0-9_-]{20,}\.eyJ[A-Za-z0-9_-]{20,}'
ASSIGNED="([Aa][Pp][Ii]_?[Kk][Ee][Yy]|[Ss][Ee][Cc][Rr][Ee][Tt]|[Pp][Aa][Ss][Ss][Ww][Oo][Rr][Dd]|[Tt][Oo][Kk][Ee][Nn])[\"']?[[:space:]]*[:=][[:space:]]*[\"'][A-Za-z0-9+/_.-]{16,}[\"']"
ALL="$PATTERN|$ASSIGNED"
KEY_FILES='(^|/)(\.env(\.[^/]*)?|id_(rsa|ed25519)|credentials\.json|[^/]*\.(pem|p12))$'
TEMPLATES='\.(example|sample|template)$'

die() { echo "SCAN DID NOT RUN: $1" >&2; exit 2; }

ROOT="$(git rev-parse --show-toplevel 2>/dev/null)" || die "not a git repository"
cd "$ROOT" || die "cannot open $ROOT"
[ "$(git rev-parse --is-shallow-repository)" = false ] ||
  die "shallow clone; run: git fetch --unshallow origin '+refs/heads/*:refs/remotes/origin/*'"
grep -qE "$ALL" <<<"AKIA""ABCDEFGHIJKLMNOP" || die "pattern self-check failed"

history="$(git log --all -m -p --no-color --no-ext-diff --format='@@commit %h')" || die "git log failed"
commits="$(git rev-list --all --count)" || die "git rev-list failed"
files="$(git log --all -m --name-only --format=)" || die "git log failed"

hits="$(awk '
  /^@@commit / { commit = $2; next }
  /^\+\+\+ /   { file = substr($0, 7); next }
  /^\+/        { print commit "\t" file "\t" $0 }' <<<"$history" |
  grep -E "$ALL" | cut -f1,2 | sort -u)"
worktree="$(git grep --untracked -lIE -e "$ALL" -- . ; [ $? -le 1 ])" || die "git grep failed"
key_files="$(sort -u <<<"$files" | grep -E "$KEY_FILES" | grep -vE "$TEMPLATES")"

echo "Scanned $commits commits across all fetched branches, plus uncommitted files."
if [ -z "$hits$worktree$key_files" ]; then echo "No known credential formats found."; exit 0; fi
[ -n "$hits" ] && printf 'In history (commit, file):\n%s\n' "$hits"
[ -n "$worktree" ] && printf 'In working files:\n%s\n' "$worktree"
[ -n "$key_files" ] && printf 'Credential-type files committed at some point:\n%s\n' "$key_files"
echo "Values are hidden on purpose. Revoke a real key first, then clean up the code."
exit 1
