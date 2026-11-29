# Interim evaluation report — updated evidence

## Question and threshold

Does an outside-team study group produce a shared guide with fewer unresolved/unassigned topics than with its usual chat/document workflow? CP1 sets a threshold of two complete group comparisons, at least four external participants total, no more unresolved topics in both tool sessions and improvement in time or clarification count. That external-user threshold is not yet established by the available evidence.

## Evidence now available

| Evidence | Supported result | Limit |
|---|---|---|
| Two CP1 discovery conversations (merged #5) | Coverage and lost discussion records motivated the design | Discovery, not prototype trial |
| Main software suite: 15 Python tests | Validation, states, owner rules, persistence, concurrency, snapshots, UTF-8 serving and frontend sync behavior | Software behavior, not human outcomes |
| Worker suite: 7 tests | Equivalent hosted rules, CORS and competing writes | Mocked technical checks, not a participant study |
| Two fresh-database HTTP-client workflows | Coverage/owner handoff and reopening/snapshot workflows pass | Automated scenarios, not two external-user sessions |
| Live board: 3 agreed topics and 3 guide versions | Stored notes, owner resolutions and published snapshots exist | Names are unverified; no participant context, start/end times or download log |
| Sean's issue #8/#9 reports | Fresh-clone setup and end-to-end client check on Windows 11/Python 3.13.11; 15 tests passed | Reported by a teammate, not an external study group |
| GitHub PR/issue/review audit | Real implementation, fixes, planning and one substantive approval identified | All-four collaboration minimum and team sessions remain unestablished |

See `TECHNICAL_VERIFICATION.md`, `BOARD_OBSERVATIONS.md`, `TEAM_EVIDENCE.md` and the raw JSON/text files under `evidence/`. Existing early snapshots remain historical records; the current audit supersedes their outdated PR statuses/test counts.

## Required outside-team sessions

| Session | Participants/context | Baseline measures | Board measures | Status |
|---|---|---|---|---|
| External S1 | Not documented | Not measured | Not measured | Pending |
| External S2 | Not documented | Not measured | Not measured | Pending |

The two automated workflows and multiple board names must not be placed in these rows as if they were human sessions. No evidence yet supports a speed improvement, lower clarification count, participant satisfaction or better learning.

## Findings and unresolved questions

Technical checks confirm that disagreement is not silently treated as agreement, an uncovered topic blocks publication, new contributions reopen review, stale updates fail and earlier guide snapshots remain stable. The live deployment contains successful stored outcomes consistent with that workflow.

The board snapshot also reveals an overgeneralized SQL conclusion: not every right-table WHERE predicate makes a LEFT JOIN behave as INNER JOIN. `WHERE r.id IS NULL` is a counterexample, reproduced in `evidence/content-check.json`. The application structures review but does not guarantee that a human-approved explanation is correct. No live note was changed during this content audit.

The public board has no identity verification or delete UI, and several demonstration topics remain in the same shared workspace. User/session provenance, facilitator help and actual download outcomes cannot be reconstructed from stored state. Browser visual/interaction checks and external-group usability outcomes still need direct evidence.

## Next evidence collection

Use `USER_TEST_PROTOCOL.md` for actual external participants. Record date, pseudonyms/group context, condition order, task set, start/end, clarification count, unresolved/unassigned topics, assistance, observations and guide export. Preserve missing data. Link subsequent design choices and actual team handovers to their PR/decision entries.
