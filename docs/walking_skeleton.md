# Walking skeleton worksheet

**Group:** 15
**Dates:** Planning discussions on 21/22 November 2026; implementation and integration followed on 29 November.
**Participants:** 蕭群恩, 江晟維, 王祥麟 and 簡惟捷, confirmed by the project owner.
**Record type:** Retrospective discussion/implementation worksheet. The meetings were discussions; no synchronous four-person coding exercise is asserted.

## 1. Purpose

The shared project description in CP1 is a board that makes exam-topic coverage, disagreement and ownership visible, then produces a reviewed study guide. The individual one-sentence descriptions requested by the session guide were not retained.

## 2. Input-to-output path and responsibilities

`Topic and explanations → shared persistence → visible coverage/disagreement → owner resolution → published guide`

The minimum task in [issue #8](https://github.com/arvin611ch/ai_in_the_loop/issues/8) is narrower: A writes an explanation and confidence level; B sees that topic as covered and an untouched topic as missing.

| Responsibility | Member | Work boundary |
|---|---|---|
| Implementation | 蕭群恩 | Topic/note input, shared state and runnable workflow |
| Review and coordination | 江晟維 | Tasks/acceptance criteria, policy and review |
| Review | 王祥麟 | Implementation checks, Windows correction and frontend synchronization |
| Design | 簡惟捷 | Design responsibility confirmed by the owner; no separate artifact linked |

These are confirmed project responsibilities, not a reconstructed log of who coded each part during a live session.

## 3. Build and connection outcome

[PR #11](https://github.com/arvin611ch/ai_in_the_loop/pull/11) is the merged implementation artifact. Fixes in [#12](https://github.com/arvin611ch/ai_in_the_loop/pull/12) and [#14](https://github.com/arvin611ch/ai_in_the_loop/pull/14) address Windows serving/setup and generated-frontend drift. Issue #8 records a teammate's successful fresh-clone check; [technical verification](../cp2/TECHNICAL_VERIFICATION.md) reproduces the covered/missing states and complete review/publication workflows.

The shared state is persisted rather than browser-local. Sample explanations used in verification are labeled as such. No AI response is used or faked in the product. The dates above do not imply that the executable prototype was already finished at the earlier planning meetings.

## 4. PR and review evidence

The implementation and fixes are merged. Sean's substantive approval on #11 explains the workflow and points to concrete fixes; the later code reviews and test results are linked in [TEAM_EVIDENCE.md](../cp2/TEAM_EVIDENCE.md). Whether each step was performed together on one screen was not recorded.

## 5. Problems, lessons and follow-through

The owner identified GitHub issue/PR/merge coordination as a discussion topic. Issues #8–#10 provide the task, setup and stewardship acceptance criteria. Later integration also exposed an append conflict in DECISIONS.md; retaining both entries avoided dropping another member's record.

The practical follow-through is to make task ownership and acceptance visible in issues, attach verification to PRs, and check the integrated revision after merging. [The expanded planning worksheet](../cp2/WALKING_SKELETON_WORKSHEET.md) supplies the full responsibility/problem/reflection account. Live coding turns and a contemporaneous team-check transcript remain unrecorded.
