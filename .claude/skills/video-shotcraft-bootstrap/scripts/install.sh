#!/usr/bin/env bash
# Idempotent installer for video-shotcraft (https://github.com/Vincentwei1021/video-shotcraft).
# Clones to $SHOTCRAFT_DIR (default ~/tools/video-shotcraft), links it as a Claude Code skill,
# installs root/template/workbench npm deps, and runs the unit tests.
set -euo pipefail
REPO_URL="https://github.com/Vincentwei1021/video-shotcraft.git"
DIR="${SHOTCRAFT_DIR:-$HOME/tools/video-shotcraft}"

if [ -d "$DIR/.git" ]; then
  git -C "$DIR" pull --ff-only || echo "pull skipped (local changes?)"
else
  mkdir -p "$(dirname "$DIR")"
  git clone --depth 1 "$REPO_URL" "$DIR"
fi

mkdir -p "$HOME/.claude/skills"
ln -sfn "$DIR" "$HOME/.claude/skills/video-shotcraft"

for sub in . template workbench; do
  (cd "$DIR/$sub" && npm install --no-audit --no-fund --loglevel=error)
done
(cd "$DIR" && npx vitest run | tail -5)
echo "video-shotcraft ready at $DIR (linked as ~/.claude/skills/video-shotcraft)"
