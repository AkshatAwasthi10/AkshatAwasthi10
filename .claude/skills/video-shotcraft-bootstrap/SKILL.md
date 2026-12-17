---
name: video-shotcraft-bootstrap
description: Ensures the video-shotcraft skill (Remotion-based cinematic product promos, shot cards, Ink Press template, SFX/BGM sound design) is installed, then hands off to it. Use whenever the user asks for a product video, promo, launch film, motion graphics, single shot/animation effect, Remotion video, or sound effects for a video, or says "video-shotcraft" — even if they do not name it. Also use when video-shotcraft is missing in a fresh container.
---

# video-shotcraft bootstrap

video-shotcraft is a large (~260 MB) external repo, so it is not committed here. This skill makes sure it exists, then defers to the real skill.

## Steps

1. Check whether `~/.claude/skills/video-shotcraft/SKILL.md` exists.
2. If not (fresh container), run `bash .claude/skills/video-shotcraft-bootstrap/scripts/install.sh`. It is idempotent: clones to `~/tools/video-shotcraft` (override with `SHOTCRAFT_DIR`), symlinks it into `~/.claude/skills/`, runs `npm install` in root, `template/` and `workbench/`, and runs the unit tests. Needs outbound access to github.com and the npm registry.
3. Read `~/.claude/skills/video-shotcraft/SKILL.md` and follow it. It first decides the mode (Ink Press template / autonomous / co-creation) and asks the user when they haven't chosen — respect that instead of starting production.
4. Repo layout: shot recipe cards in `references/shots/`, pipeline in `references/pipeline.md`, template in `template/TEMPLATE.md`, sound design in `references/sound-design.md`, Gallery at https://vincentwei1021.github.io/video-shotcraft/.

## Notes

- Remotion downloads headless Chrome on first render. On low-core Linux pass `--concurrency=1`; see the "Headless Linux / CI notes" in the repo README.
- Page capture installs puppeteer on demand; Freesound SFX search needs the user's own API key — ask for it, never hardcode it.
- Never commit rendered videos or the cloned repo.
