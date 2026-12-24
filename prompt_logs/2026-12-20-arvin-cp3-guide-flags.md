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

## 2026-12-23: revision after xiao-0001's review

Tool and model: Claude Code, Claude Fable 5.2 (`claude-fable-5-2`).

What I asked (verbatim):

> 你看一下ai in the loop 現在有啥是可以merge回去的

> #33 還需要完成實質程式碼合併跟完整修改循環，另外 #33、#34、#35 記得確認 Human Review。

What the AI did:

1. It read xiao-0001's three comments on this PR. The review found that `tests/fixtures/guide-golden.json` did not cover the `(not recorded)` wording. Each backend asserted that wording in its own test, so a change on one side would leave the other side passing.
2. Confirming a conclusion requires a source in both backends (`required(data, 'source', 500)`), so the replayed steps in the fixture cannot produce an empty source. The AI added a `stored` part to the fixture instead. It holds one topic as it is stored, with an empty source and one flagged note, and the guide both backends must render from it.
3. It added one test on each side that reads `stored` and calls `guide_text` in `app/server.py` or `guideText` in `deployment/backend/worker/index.js` directly. No product code changed.
4. It ran the browser steps the reviewer asked for and wrote the reply on the PR.

Checks the AI ran (2026-12-23, Python 3.12, Node 24):

- `python3 -m unittest discover -s tests`: 37 tests pass (36 before this revision).
- `node --test tests/*.test.mjs` in `deployment/backend`: 24 tests pass, 0 skipped (23 before).
- The new test fails when it should. In a scratch copy the AI changed the wording in `app/server.py`, in the Python test and in the fixture, and left the Worker alone. All Python tests passed, the Worker's own `(not recorded)` test passed, and only the new Worker test failed. Before this revision that drift would have passed on both sides.
- `git merge-tree` shows that #36, which is stacked on this branch, still merges cleanly.
- A two-person run in headless Chromium on a throwaway local board, with Alice and Bob in separate browser contexts and Bob on a 420 px screen. It made 18 checks and all passed. After version 1 the publish button reads 已是最新版 and is disabled for both members, also after a reload. When Bob rewords his note and keeps the flag, and Alice confirms the same words, the button still reads 已是最新版 and no second version exists. When Bob withdraws the flag and Alice confirms the same words, the button is enabled again and version 2 has no disagreement line. No page or console errors.

Second commit the same day. While re-reviewing #24 for me, the AI merged #24 and this branch onto `main` together. `test_page_reads_guide_current_instead_of_rebuilding_the_guide` failed, because it required that the page never contains `Reviewed by`, and the guide comparison in #24 reads that line to find where a topic ends. Git reported no conflict in the test file, so `main` would have turned red after the second of the two merges. The test now checks for `(not recorded)` and `Disagreement flagged by`, which appear only where a guide is built. The page on `main`, which still builds the guide itself, contains `(not recorded)`, so the test still catches what it was written for. With the change, 37 Python tests pass on this branch and on #24 plus this branch.

Not done: nobody has tried the page by hand, and it has not run against a deployed Worker.

## What I kept, changed or rejected

I posted this as my author's review on the PR on 2026-12-23 ([review](https://github.com/arvin611ch/ai_in_the_loop/pull/33#pullrequestreview-6476219027)). Claude Code drafted the wording when I asked for it (`好了之後給我#33的comment  我留一下然後就同意了`), and I posted it under my name.

> Kept: the line sits under the conclusion, so `Reviewed by:` stays the last line of a topic and #24's comparison keeps working. The shared fixture stays as the check that the two backends write the same text.
>
> Changed: nothing by hand. Today's two commits came from xiao's review (the `(not recorded)` wording is now in the shared fixture) and from testing this branch together with #24 (the page test no longer forbids `Reviewed by`).
>
> Rejected: blocking the owner from confirming while a note is flagged. The owner still decides, and the guide says who disagreed.
>
> Not done: I have not tried the five steps by hand in a browser. The browser checks so far were run by Claude Code.
