# CP3 collaboration recovery, 19 December 2026

OpenAI Codex, GPT-6. Three GPT-6.1 Terra agents exercised the local API with synthetic study notes. Their data stays outside the repository and is excluded from participant evaluation.

## Relevant task instruction (verbatim)

> 我们得先回去把我们的系统做好。我们先来开始全心专研把系统做好，然后再push，再发PR

## Output and checks

The exact retained implementation and tests are the diff for this change against ccf2f02. The frontend protects edits made during an outstanding save, waits for manual refresh and keeps a retry action after a failed refresh. The Python API derives guide numbers within each room. No schema or production data changed.

Browser regression before the fix: `Error: Late response erased new draft`. The second rehearsal room also returned `AssertionError: 2 != 1` for its first publication.

- `python3 -m unittest discover -s tests` passed 27 tests.
- `node --test deployment/backend/tests/*.test.mjs` passed 17 tests.
- `python3 deployment/sync_pages.py` regenerated the hosted mirror.
- Run the functions in `tests/browser-recovery.js` and `tests/browser-flow.js` with a Playwright page in a new browser context pointed at a local server. Both passed in Edge on Python and local Wrangler after rebuilding the static asset with `node deployment/cloudflare/build.mjs`.

## Human disposition

Pending review. Reviewers should check the draft comparison, stale submission guard and per-room version numbers. No human acceptance, participant outcome or approval is claimed.
