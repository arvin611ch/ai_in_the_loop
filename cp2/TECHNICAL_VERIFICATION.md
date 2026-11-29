# Technical verification

The following checks were run against the implementation merged into `main`.

| Check | Result | Record |
|---|---|---|
| Python suite | 20 passed | [Full output](evidence/automated-tests-current.txt) |
| Worker suite | 10 passed | [Full output](evidence/worker-tests-current.txt) |
| Coverage and owner handoff | Passed | [Workflow results](evidence/technical-workflows.json) |
| Reopening and guide snapshots | Passed | Same workflow record |
| Live-board observation | 3 agreed topics, 3 publications | [Observation report](BOARD_OBSERVATIONS.md) |

## Reproduction

Run from the repository root. On Windows, use `python` in place of `python3`.

```sh
python3 -m unittest discover -s tests -v
node --test deployment/backend/tests/board.test.mjs
python3 cp2/verify_workflows.py
```

The extra workflow script uses temporary databases and two independent HTTP clients. It does not add data to the public board.

## Workflow coverage

**Coverage and handoff:** Create covered and uncovered topics, inspect their status from the second client, reject an invalid resolution, assign a contributing owner, resolve both topics and publish. Publication remains blocked while either topic is unresolved.

**Reopening and snapshots:** Confirm that high confidence alone does not imply agreement, reject a stale edit, reopen review with a disputed note, block publication, then publish a revised guide after re-review. The earlier guide must remain unchanged.

Both workflows compare the clients' final state and reopen the database to check persistence. They are technical checks, not measurements of human task duration, ease of use or successful browser downloads.
