# Interim evaluation report

## Evaluation question

Does the board help an outside-team study group produce a shared guide with fewer unresolved or unassigned topics than its usual chat-and-document workflow?

CP1 defines the minimum comparison as two complete group sessions with at least four external participants in total. In both comparisons, the tool should leave no more unresolved topics and improve either completion time or clarification count. The current evidence does not yet establish that threshold.

## Evidence collected

| Evidence | Result supported | Limitation |
|---|---|---|
| Two CP1 discovery conversations | Missing coverage and lost discussion records motivated the design | Discovery interviews, not prototype trials |
| 15 Python tests | State rules, validation, ownership, persistence, concurrency, guide snapshots, HTTP serving and frontend synchronization | Software behavior |
| 7 Worker tests | Hosted interaction rules, CORS and competing writes | Mocked technical checks |
| Two fresh-database HTTP workflows | Coverage/owner handoff and reopening/versioned publication pass | Automated clients |
| Live-board snapshot | 3 agreed topics and 3 published guide versions | No verified participant context or task timing |
| Teammate reports in issues #8/#9 | Fresh-clone setup and API workflow on Windows 11/Python 3.13.11; 15 tests passed | Reported by a project member |

Commands and raw results are linked from [TECHNICAL_VERIFICATION.md](TECHNICAL_VERIFICATION.md). [BOARD_OBSERVATIONS.md](BOARD_OBSERVATIONS.md) documents the live snapshot, and [TEAM_EVIDENCE.md](TEAM_EVIDENCE.md) covers the collaboration audit, including the latest substantive approvals on #15/#16.

## Findings

The technical workflows verify the intended state transitions. An uncovered topic blocks publication; high confidence alone does not establish agreement; a contributing owner must record the resolution; and a new note reopens review. Stale writes are rejected, while an earlier published guide remains unchanged after a later revision. Independent clients read the same state, and data persists when the database is reopened.

The live board contains outcomes consistent with this workflow, including separate explanations, disagreement flags, owner conclusions and successive guide versions. Its self-reported names and lack of an event history prevent reconstructing who performed each step, how long it took or how much help was needed. Download completion is not recorded by the API.

A content check also found an overgeneralized LEFT JOIN statement in the saved guide. A right-table WHERE predicate removes unmatched rows only if it rejects their NULL-extended values; `WHERE r.id IS NULL` is a counterexample. The [SQLite check](evidence/content-check.json) demonstrates the difference. This illustrates the boundary of the tool: it records human agreement but does not guarantee a correct explanation. The audit left the live notes unchanged.

## Outside-group comparison

| Session | Participant context | Baseline measures | Board measures | Status |
|---|---|---|---|---|
| S1 | Not documented | Not measured | Not measured | Pending |
| S2 | Not documented | Not measured | Not measured | Pending |

The available evidence supports a working shared prototype, but not a claim of faster study preparation, fewer clarification messages, improved satisfaction or better learning. Automated clients, teammate checks and multiple stored names are not counted as external participants.

## Next steps

Run the two comparisons using [USER_TEST_PROTOCOL.md](USER_TEST_PROTOCOL.md), recording condition order, task familiarity, start/end times, clarification counts, unresolved/unassigned topics and facilitator help. Keep the resulting guides and observations, then link each design change to its finding and decision record. Browser usability, mobile interaction and the cost of the publication gate remain open questions.
