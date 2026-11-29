# Interim evaluation report

## Evaluation question

Does the board help an outside-team study group produce a shared guide with fewer unresolved or unassigned topics than its usual chat-and-document workflow?

CP1 defines the minimum comparison as two complete group sessions with at least four external participants in total. In both comparisons, the tool should leave no more unresolved topics and improve either completion time or clarification count. The current evidence does not yet establish that threshold.

## Evidence collected

| Evidence | Result supported | Limitation |
|---|---|---|
| Two CP1 discovery conversations | Missing coverage and lost discussion records motivated the design | Discovery interviews, not prototype trials |
| 20 Python tests | State rules, validation, ownership, persistence, concurrency, guide snapshots, HTTP serving and frontend synchronization | Software behavior |
| 10 Worker tests | Hosted interaction rules, CORS and competing writes | Mocked technical checks |
| Two fresh-database HTTP workflows | Coverage/owner handoff and reopening/versioned publication pass | Automated clients |
| Live-board snapshot and owner confirmation | 3 agreed topics, 3 guide versions; two external participants identified in topic 3 | Individual session timing, facilitator help and downloads not logged |
| Two individual external-user trial records | U1 contributes under Sean/Sean-2 and records the conclusion; U2/Musk contributes a competing explanation | Same shared task; no baseline or task-duration measures |
| Teammate reports in issues #8/#9 | Fresh-clone setup and API workflow on Windows 11/Python 3.13.11; 20 tests passed | Reported by a project member |

Commands and raw results are linked from [TECHNICAL_VERIFICATION.md](TECHNICAL_VERIFICATION.md). [BOARD_OBSERVATIONS.md](BOARD_OBSERVATIONS.md) documents the live snapshot, and [TEAM_EVIDENCE.md](TEAM_EVIDENCE.md) covers the collaboration audit, including the latest substantive approvals on #15/#16.

## Findings

The technical workflows verify the intended state transitions. An uncovered topic blocks publication; high confidence alone does not establish agreement; a contributing owner must record the resolution; and a new note reopens review. Stale writes are rejected, while an earlier published guide remains unchanged after a later revision. Independent clients read the same state, and data persists when the database is reopened.

The live board contains outcomes consistent with this workflow, including separate explanations, disagreement flags, owner conclusions and successive guide versions. The project owner has confirmed two external participants and the alias mapping, allowing their saved actions to be attributed in [USER_TRIAL_RECORDS.md](USER_TRIAL_RECORDS.md). The lack of an event history still prevents reconstructing exact individual task durations or facilitator assistance. Download completion is not recorded by the API.

A content check also found an overgeneralized LEFT JOIN statement in the saved guide. A right-table WHERE predicate removes unmatched rows only if it rejects their NULL-extended values; `WHERE r.id IS NULL` is a counterexample. The [SQLite check](evidence/content-check.json) demonstrates the difference. This illustrates the boundary of the tool: it records human agreement but does not guarantee a correct explanation. The audit left the live notes unchanged.

## External-user records and comparison status

| Record | Participant context | Stored activity and outcome | Measures unavailable |
|---|---|---|---|
| U1 | One external participant using Sean and Sean-2 | Two explanations; owner/resolver; publication of guide 3 under the participant's label | Start/end time, clarification count, assistance and download completion |
| U2 | A second external participant, Musk | Medium-confidence competing note and explicit disagreement; the issue appears in the recorded conclusion | Separate completion time, direct usability rating and independent publishing/download outcome |

The project owner confirmed that both are real people outside Group 15. Their activity is documented separately even though it concerns the same shared topic. The first two demonstration topics and automated clients are not counted as external participants.

The two individual records provide real-user content findings, but do not constitute the two controlled group comparisons with at least four external participants specified in CP1. Baseline measures and individual session boundaries were not recorded. There is therefore no measured claim of faster preparation, fewer clarification messages, improved satisfaction or better learning.

The owner also confirmed four-member project discussions on 21/22 November and merge-day participation on 29 November. These are documented with their provenance in [TEAM_SESSIONS.md](TEAM_SESSIONS.md), separately from product-outcome measures.

## Next steps

For subsequent comparative sessions, use [USER_TEST_PROTOCOL.md](USER_TEST_PROTOCOL.md), recording condition order, task familiarity, start/end times, clarification counts, unresolved/unassigned topics and facilitator help. Keep the resulting guides and observations, then link each design change to its finding and decision record. Browser usability, mobile interaction and the cost of the publication gate remain open questions.
