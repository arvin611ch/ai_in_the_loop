# AI-assistance record — 江晟維 (arvin611ch), 2026-12-20

Tool and model: Claude Code, Claude Fable 5.2 (`claude-fable-5-2`).

## What I asked (verbatim)

> 你看一下ai in the loop Please check https://csic30216-fall26.denniswang.net/project/cp3/ for more information.  完成它

## What the AI did

1. It read the CP3 page and the repository. It reported that I had no merged code PR since CP2, no PR with a change request, and that my second steward turn starts on 2026-12-21.
2. It picked the change for this PR on its own. The source is the risk statement in my Week 15 lab form (2026-12-17). There the published guide hid a flagged objection in 4 of 4 tries, and the form suggested listing the flagged notes' writers under the topic.
3. It wrote `flagged_by` and `guide_text` in `app/server.py`, `flaggedBy` and `guideText` in `deployment/backend/worker/index.js`, the `guide_current` value in both backends, the two notices in `app/index.html`, the tests, the shared fixture `tests/fixtures/guide-golden.json`, the README sentences and the DECISIONS.md entry. It regenerated `deployment/pages/index.html` with `deployment/sync_pages.py`.
4. The branch started on `jackson/cp3-study-workspace`. PR #20 and PR #25 were merged while it worked, so it rebased onto `main` and resolved two conflicts in `app/index.html` by keeping the layout from #25 and adding the two notices again.
5. After opening the PR it ran the guide comparison from PR #24 on guides with the new line. With the line after `Reviewed by:`, the comparison showed the next topic as changed too (2 old parts against 1 new part), because #24 splits topics after `Reviewed by:`. It moved the line to right under the conclusion. The same comparison then marked only the new line.

## Checks the AI ran (2026-12-20, Python 3.12, Node 24)

- `python3 -m unittest discover -s tests`: 36 tests pass (30 before this change).
- `node --test tests/*.test.mjs` in `deployment/backend`: 23 tests pass, 0 skipped (19 before).
- `node scripts/build.mjs` and the Cloudflare frontend build with `cmp`, as in CI.
- A two-person run in headless Chromium on a throwaway local board, with Alice and Bob in separate browser contexts and Bob on a 420 px screen. It made 12 checks and all passed: the notice in the confirm form, the line on the confirmed topic, the stored guide containing `Disagreement flagged by: Bob`, the publish button changing to 已是最新版, Bob withdrawing his flag, the topic reopening on Alice's screen, and version 2 without the line. No page or console errors.

## What I kept, changed or rejected

To be filled in by me after I read the diff (see the PR checklist).
