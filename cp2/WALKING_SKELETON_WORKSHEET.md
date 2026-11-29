# Walking-skeleton planning worksheet and implementation follow-through

## Context

The team held project discussions on 21 and 22 November 2026. All four members attended, as confirmed by the project owner. The owner clarified that these were discussions, rather than a synchronous four-person coding session. This worksheet was compiled retrospectively from that confirmation, CP1 and the subsequent repository records.

The [original confirmation](evidence/member-confirmations.md), [team-session record](TEAM_SESSIONS.md) and [collaboration report](TEAM_EVIDENCE.md) identify the sources and distinguish planned roles from traceable implementation actions.

## Roles

| Member | Responsibility confirmed by the owner | Supporting record |
|---|---|---|
| 蕭群恩 | Lead implementation and prepare the runnable prototype | Prototype/deployment and follow-up fixes in #11; verification/report work in #16 |
| 江晟維 | Review and coordination | Issues #8–#10, initial steward assignment and substantive reviews on #15/#16 |
| 王祥麟 | Review | Detailed review on #11; Windows/setup and frontend-sync fixes in #12/#14 |
| 簡惟捷 | Design | Responsibility confirmed by the owner; no separate design artifact or confirmed GitHub handle linked |

These responsibilities do not imply that everyone wrote code, performed every review or held the steward role during the discussions. AI-assisted development is disclosed separately in the team's usage records.

## Minimum shared interaction

The target was the smallest useful part of the CP1 study workflow: one member submits a topic explanation and confidence level, and another member reads the same board to distinguish a covered topic from one nobody has addressed. [Issue #8](https://github.com/arvin611ch/ai_in_the_loop/issues/8) expresses this as an explicit acceptance condition.

The subsequent implementation in [PR #11](https://github.com/arvin611ch/ai_in_the_loop/pull/11) supports that interaction and extends it to disagreement, owner resolution and a versioned guide. [#12](https://github.com/arvin611ch/ai_in_the_loop/pull/12) corrects Windows serving/setup, and [#14](https://github.com/arvin611ch/ai_in_the_loop/pull/14) adds generated-frontend synchronization. The fresh-clone report in issue #8 and the technical workflows verify the shared states. These outcomes are linked to the later implementation rather than backdated to the discussion meetings.

## Problems and handling

### Making GitHub work traceable

The discussion needed to clarify how work would be uploaded, where problems should be recorded and how changes would be reviewed before integration. The repository gives the subsequent concrete examples: #8 defines the main task and acceptance condition, #9 identifies missing setup documentation, and #10 identifies steward/handover gaps. Implementation changes and reviews are then linked through PRs rather than treated as resolved merely because a branch was pushed.

The resulting working distinction is: an issue records a problem, owner and acceptance condition; a PR proposes a change and includes verification; a review checks the proposed change; merging integrates an accepted revision. The remaining approval/assignment gaps are recorded in TEAM_EVIDENCE.md rather than assumed to be complete.

### Resolving overlapping decision-log changes

Several PRs appended entries to DECISIONS.md. Synchronizing merged #15 into #16 produced an actual conflict. The resolution retained both the rotation amendment and CP2 evidence entries, then checked for conflict markers and rebuilt the submission package. This example comes from the later integration work, not a reconstructed quotation from the earlier meetings.

## Lessons and next steps

The repository follow-through shows why responsibility, acceptance and completion need separate records. Pushing a branch is not the same as reviewing or merging it; a working result should be linked to a tested revision. Shared documents also need conflict review, since taking one side wholesale can erase another person's decision.

The next steps are to complete the pending feature reviews, keep frontend/API versions coordinated, and update the test/report counts after integration. Each member's code contributions, substantive approvals and actual steward turns still need to be checked individually. Discussion attendance and design responsibility are recorded as contributions without substituting them for code authorship or approval requirements.

## Record boundary

This worksheet documents a confirmed four-person planning discussion and its later implementation/verification trail. Exact meeting times, speaking turns and a contemporaneous live-coding worksheet were not retained. It does not certify a synchronous four-person build exercise.
