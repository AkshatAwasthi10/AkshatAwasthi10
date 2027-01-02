#!/usr/bin/env bash
# Run: bash .claude/skills/claude-monthly-tuneup/tests/scan-secrets.test.sh
set -uo pipefail
SCAN="$(cd "$(dirname "$0")/.." && pwd)/scripts/scan-secrets.sh"
WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT
# Assembled at run time so this file never matches the scanner itself.
FAKE_KEY="AKIA""ABCDEFGHIJKLMNOP"
failures=0

new_repo() {
  git init -q "$WORK/$1" && cd "$WORK/$1" || exit 1
  git config user.email test@example.com; git config user.name test
  git config commit.gpgsign false
  echo hello > readme.txt; git add .; git commit -qm init
}
check() { # name, expected exit code, actual exit code
  if [ "$2" = "$3" ]; then echo "ok   $1"; else echo "FAIL $1 (want $2, got $3)"; failures=$((failures + 1)); fi
}

new_repo clean
bash "$SCAN" >/dev/null 2>&1; check "exits 0 when the repo is clean" 0 $?

new_repo history
echo "key=$FAKE_KEY" > config.txt; git add .; git commit -qm add
git rm -q config.txt; git commit -qm remove
out="$(bash "$SCAN" 2>&1)"; check "exits 1 when a deleted secret is still in history" 1 $?
grep -q "config.txt" <<<"$out"; check "names the file that held the secret" 0 $?
grep -q "$FAKE_KEY" <<<"$out"; check "never prints the secret value" 1 $?

new_repo branch
git checkout -qb other; echo "$FAKE_KEY" > b.txt; git add .; git commit -qm b; git checkout -q -
bash "$SCAN" >/dev/null 2>&1; check "finds a secret on another branch" 1 $?

new_repo uncommitted
echo "$FAKE_KEY" > new.txt
bash "$SCAN" >/dev/null 2>&1; check "finds a secret in an uncommitted file" 1 $?

new_repo envfile
echo "MODE=dev" > .env; git add -f .env; git commit -qm env
bash "$SCAN" >/dev/null 2>&1; check "flags a committed .env file" 1 $?

new_repo shallow_source
echo two > readme.txt; git commit -qam two
git clone -q --depth 1 "file://$WORK/shallow_source" "$WORK/shallow"; cd "$WORK/shallow"
bash "$SCAN" >/dev/null 2>&1; check "exits 2 on a shallow clone, history is incomplete" 2 $?

mkdir "$WORK/plain"; cd "$WORK/plain"
bash "$SCAN" >/dev/null 2>&1; check "exits 2, not clean, when git fails" 2 $?

echo; [ "$failures" = 0 ] && echo "all passed" || { echo "$failures failed"; exit 1; }
