# CP3 workspace assistance, 14 December 2026

OpenAI Codex, GPT-6. Local branch `jackson/cp3-study-workspace`.

## User prompt, verbatim

> 好，那我们就先把优先度从高往低做吧。可能我们做到 P2差不多，P3的话，P3的话到时候再说，看看到时候方案再说。那前面这些就是你可以参考现有的那些产品，网络上面有的产品，看他们怎么做。如果说真的需要问的话可以来问我。就是我可能给你一下我的建议啦。我们就先赶快开始进行优化吧

## Proposed output and evidence

The retained implementation is in `app/index.html`, `app/server.py`, `deployment/backend/worker/index.js` and the generated Pages copy. The assistant wrote room, review, activity and editing logic, added tests in `tests/test_rooms.py`, `tests/browser-flow.js` and `deployment/backend/tests/board.test.mjs`, and updated the three READMEs and decision proposal. Inspect the exact changes against base `f676191`. The interface takes inspiration from [Linear My Issues](https://linear.app/docs/my-issues) and [Notion views](https://www.notion.com/help/views-filters-and-sorts). No runtime AI was added.

The assistant reproduced the lost draft and reassignment issues on the original prototype. The local browser exercise uses simulated participants. No external-user comparison, human review, remote rollout or steward approval is claimed.

## Human disposition

TODO: Record which changes the author accepts, revises or rejects and why, attach the relevant verbatim interaction output for review, and document the human verification. The source files preserve the implementation, not a full conversation transcript.

## Follow-up requested after performance testing

> 好，那就根据这些进行优化吧。

Codex proposed and implemented changes to the Python and Worker APIs, room storage migration, generated Pages frontend, related tests, READMEs and decision record. The changes address duplicate publication, large rooms, long text, Markdown reading, polling and Unicode validation. Local benchmarks used SQLite as a D1 adapter and synthetic users. No live deployment, independent participant results or human approvals are recorded here.

## Rehearsal and branch handoff

The author requested a final development pass and a push to GitHub before recruiting external participants. Codex added the optional sample room in `app/demo.py`, wired the flag in `app/server.py`, changed nickname handling in the frontend, regenerated the Pages file and added rehearsal and cross-tab checks. The sample room contains fictional data only. The branch is for review. The author has not recorded a line-by-line check or a merge decision.
