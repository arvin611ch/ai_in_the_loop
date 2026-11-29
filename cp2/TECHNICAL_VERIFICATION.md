# Technical verification

## Reproducible checks on the merged main implementation

| Check | Result | Record |
|---|---|---|
| Python software suite | 15 tests passed | `evidence/automated-tests-current.txt` |
| Hosted Worker suite | 7 tests passed | `evidence/worker-tests-current.txt` |
| Independent HTTP-client workflow A | Passed | `evidence/technical-workflows.json` |
| Independent HTTP-client workflow B | Passed | Same JSON |
| Read-only live-board observation | 3 agreed topics, 3 publications | `BOARD_OBSERVATIONS.md` and snapshot |

Run from the repository root:

```sh
python3 -m unittest discover -s tests -v
node --test deployment/backend/tests/board.test.mjs
python3 cp2/verify_workflows.py
```

Workflow A creates covered and uncovered topics in a fresh temporary database, verifies that the second client sees coverage/confidence/disagreement, rejects resolutions without the correct owner/contributor, blocks publication while a topic is missing, then publishes once both topics are reviewed.

Workflow B checks that high confidence alone does not mean agreement, stale edits fail, new notes reopen review, publication is blocked until re-review, and an old guide remains unchanged when a new version is published. Both workflows compare two separate HTTP clients and reopen the database to verify persistence. They operate locally and do not add data to the public board.

These are automated technical workflows, not external human study sessions. Their execution time is not a measure of human task completion time. Browser layout, cognitive difficulty, download behavior and usability remain separate questions. API/server tests cannot establish user satisfaction or improved learning.
