# Interim evaluation report — 2026-11-29

## Question and success threshold

Does the board help an outside-team study group turn individual explanations into a shared guide with fewer unresolved/unassigned topics than its chat/document workflow? CP1 calls for two complete comparisons with external groups, at least four participants total. In both comparisons, the board must leave no more unresolved topics and improve either completion time or clarification-message count. We retain that threshold; it has not been met.

## Evidence collected

| Evidence | What it supports | What it cannot establish |
|---|---|---|
| Two CP1 discovery conversations reported in merged PR #5 | Missing coverage, buried decisions and version uncertainty motivated the problem | Prototype usability or improvement against baseline |
| 13 automated software tests | State rules, input checks, ownership, persistence, publication snapshots, competing updates and two-client HTTP access | Real-user task success, satisfaction, learning, browser usability |
| GitHub PR-list snapshot retrieved 2026-11-29 | PRs #1–#5 merged; #6–#7 open at retrieval | Four substantive code contributors or required steward-review quality |

The complete machine test output is `evidence/automated-tests.txt`. No real-user measures, browser screenshots or Week 12 demo records were available at preparation time. Tests use synthetic explanations and named clients; these clients are not research participants.

## Hosted implementation verification

The prototype is live at https://xiaoce.me/study-board/. Seven additional Worker tests passed. The deployed API returned the correct CORS headers for the personal domain and passed the create-topic → two demo contributors → dispute → owner → resolution → published-guide walkthrough against D1. The board contains one clearly labeled synthetic demonstration. This is deployment verification, not a real-user study or evidence of improved study outcomes. Browser visual testing remains pending. See `../deployment/README.md`.

## Results so far

| Session | Participants | Baseline time / clarifications / unresolved | Board time / clarifications / unresolved | Outcome |
|---|---|---|---|---|
| S1 | Not conducted/documented | Not measured | Not measured | Pending |
| S2 | Not conducted/documented | Not measured | Not measured | Pending |

No claim of faster work, fewer clarification messages, accurate study content or successful real-world collaboration is supported yet. The current result is a runnable technical prototype with behavior verified at the model/API level.

## Limitations and next evaluation

The board uses self-reported names and confidence. Two contributors plus an owner's conclusion do not prove agreement, and a high-confidence false explanation can still be accepted by humans. The publication gate may add overhead or encourage rushed approval. Polling defers redraw while a form has focus; stale submissions reject instead of overwriting. Browser behavior, mobile layout, network interruption and accessibility need direct checks.

Run S1 and S2 with the supplied protocol, recording timestamps, clarification counts and unresolved/unassigned topics for each condition. Use comparable task sets and reverse condition order in the second session to reduce practice effects; report the order explicitly. Retain guide exports and anonymized observations. Revise this report with raw measures, findings, design changes and unaddressed issues; preserve missing data rather than estimating it.
