---
name: claude-monthly-tuneup
description: Use when the monthly tune-up is due, when spare Claude usage is about to reset or a bonus-usage offer is ending, or when asked to clean up, secure, speed up, test and automate a project in one pass.
---

# Claude Monthly Tune-up

Spend spare Claude usage on work that keeps paying off, not on random prompts.
Five jobs, in this order: **Refactor, Secure, Optimize, Test, Automate.**

If asked for only one job, do only that one.

## Before starting

1. Fetch every branch: `git fetch origin '+refs/heads/*:refs/remotes/origin/*'`.
2. List open pull requests. If last month's tune-up PR is still open, continue
   on its branch instead of opening a second one.
3. Work out what the project is. Read its README, manifests and CI config.
4. Mark each job **applies** or **does not apply**, with the reason. A repo with
   no app has nothing to optimize; say so and move on. Do not invent work.
5. Run the existing tests and record the result. This is the baseline.

## The five jobs

| Job | Look for | Done when |
|---|---|---|
| 1. Refactor | Duplicate logic, unused files, needless nesting | Behaviour is unchanged and tests match the baseline |
| 2. Secure | Leaked keys, missing login checks, one user reading another's data, unsafe queries | Each finding is fixed or reported with file and line |
| 3. Optimize | Slow API calls, repeated requests, slow pages | There is a before and after number, measured the same way |
| 4. Test | Main user actions with no test | New tests pass, and fail when the feature is broken on purpose |
| 5. Automate | Requests the user keeps retyping | A skill or scheduled task replaces the retyping |

### 1. Refactor
- Before removing a file, search for its name in imports, config, build files
  and docs. Remove it only with zero matches, and list it in the report.
- Leave vendored code alone (`node_modules`, anything in `skills-lock.json`).
  Update it from its source instead.

### 2. Secure
- Run `bash .claude/skills/claude-monthly-tuneup/scripts/scan-secrets.sh`.
  Exit 0 is clean, 1 is a finding, 2 means it **did not run**: fix that and
  rerun, never report it as clean.
- The scan knows common key formats only. Also read the code that handles login,
  permissions, database queries and user input.
- For an app with accounts, test three cases: owner gets 200, another account
  gets 403 (or 404), no session gets 401.
- A real leaked key must be revoked by its owner. Deleting the line is not
  enough. Tell the user privately; never put the key or its location in a PR,
  issue or commit message.

### 3. Optimize
- Measure first. Fix the slowest thing, then measure again.
- Usual wins: one batched request instead of several, load main content first
  and defer the rest, cache repeated reads.

### 4. Test
- Cover the main user actions first, using the project's own test framework.
- Never weaken, skip or delete a test to make it pass.

### 5. Automate
- Check open PRs for skills that were written but never merged. Unmerged skills
  do not load, so name them: merging is the cheapest win available.
- Propose a new skill only for something requested three or more times.

## Claude usage check

Report on these each month:
- **Always-loaded text.** `CLAUDE.md` and `.claude/rules/` cost tokens in every
  session. Measure with `wc -c` and suggest what to move into a skill, which
  loads in full only when used.
- **Unused plugins and connectors.** Suggest turning off those the user does not
  recognise. `/context` shows what fills a session.
- **Habits.** `/clear` between unrelated tasks, one complete request instead of
  many small corrections, a smaller model for simple work, `/usage` to see
  what is left.

Suggest these changes. Do not remove the user's rules, plugins or settings.

## Limits on unattended runs

- Put changes in **one draft pull request**. Never merge, never push to the
  default branch, never delete branches, never deploy.
- No changes needed means no pull request. Just send the report.
- Do not buy credits or spend them on paid tools.

## Report

Short and in plain language, in this order:
1. One line: what improved.
2. The five jobs: done, nothing needed, does not apply, or not finished, each
   with its evidence (test result, number, or file).
3. What the user must do, such as merging a PR or revoking a key.
4. The single best usage-saving change for next month.
