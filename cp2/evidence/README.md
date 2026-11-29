# Evidence index

The submission reports distinguish current verification, earlier snapshots and outstanding human-evaluation records.

## Current records

| File | Contents |
|---|---|
| [automated-tests-current.txt](automated-tests-current.txt) | Latest 20-test Python result |
| [worker-tests-current.txt](worker-tests-current.txt) | Latest 10-test Worker result |
| [technical-workflows.json](technical-workflows.json) | Two local HTTP-client scenarios and their checks |
| [board-snapshot.json](board-snapshot.json) | Read-only deployed-board state, source URL and retrieval timestamp |
| [content-check.json](content-check.json) | SQLite counterexample for the saved LEFT JOIN statement |
| [github-audit-current.json](github-audit-current.json) | Retrieved PRs, file lists, review bodies, issues and comments |
| [github_prs.json](github_prs.json) | Compact PR-status index from the same audit |

Additional pre-merge checks: [#17 Python](pr17-python-tests.txt), [#17 Worker](pr17-worker-tests.txt), [#18 Python](pr18-python-tests.txt), [#18 Worker](pr18-worker-tests.txt). These results belong to the isolated PR heads, not the currently shipped source.

The [fresh-package verification](packaged-verification.json) records tests run from an extracted ZIP and hashes of the tested source files.

Participant identity/context and team dates/attendance are documented in [member-confirmations.md](member-confirmations.md), supplementing the board and repository snapshots.

## Historical context

| File | Contents |
|---|---|
| [CP1_REMOTE_2026-11-29.md](CP1_REMOTE_2026-11-29.md) | CP1 discovery interviews and original plan |
| [WEEK12_GUIDELINES_PR7.md](WEEK12_GUIDELINES_PR7.md) | Snapshot taken while #7 was open; the revision is now merged |
| [automated-tests.txt](automated-tests.txt) | Original 13-test result before later fixes and sync test |

The current records supersede earlier status/test counts without altering their historical contents. The owner-confirmed individual trial records and team-session report are included in the parent folder. Per-session timing, controlled-comparison measures and a contemporaneous synchronous-build worksheet remain unavailable.
