---
name: release-review
description: Use when changes are ready to merge, publish or deploy and need a final check.
disable-model-invocation: true
---

# Release Review

1. **Diff.** Compare the branch with the default branch. Read every changed file
   and note bugs, leftover debug code and accidental files.
2. **Secrets.** Run `bash .claude/skills/claude-monthly-tuneup/scripts/scan-secrets.sh`.
   Exit 2 means it did not run; that is not a pass.
3. **Tests.** Run the project's tests. If there are none, say so.
4. **Report.** Start with **Ready** or **Not ready**, then list problems with
   file and line, most serious first.

Report only. Do not fix, merge, publish or deploy: a human approves the release.
