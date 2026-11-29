# Checkpoint 2 — Group 15

**Project:** Study Alignment Board

**Team:** 蕭群恩 (114950007)、江晟維 (113611097)、王祥麟 (113304035)、簡惟捷 (110654013)

**Repository:** https://github.com/arvin611ch/ai_in_the_loop

**Live prototype:** https://xiaoce.me/study-board/

**Status:** Working prototype is deployed and merged into main. Technical tests and collaboration audit are documented; required external-user trials and all-four team-session/per-person evidence remain incomplete.

## Product and implementation

The prototype continues CP1: members submit topic explanations and confidence, explicitly flag disagreement, assign an owner, record a checked shared conclusion and publish a versioned guide. A new note reopens review; uncovered or unresolved topics block publication. Two distinct named contributors and a contributing assigned owner are required before resolution. Names are self-reported; this is not unanimous voting or identity verification.

`app/` is the standard-library Python/SQLite local service. `deployment/backend/` is the equivalent Worker/D1 hosted API; GitHub Pages serves the personal-domain frontend. `deployment/sync_pages.py` generates the hosted page from the local UI source. README provides clone/run/test instructions including Windows commands. Source and fixes are merged via #11, #12 and #14.

## Evidence and deliverable map

| Requirement | Included artifact | Current status |
|---|---|---|
| Working shared prototype | `app/`, `deployment/`, README, live URL | Implemented/deployed; 15 Python and 7 Worker tests pass; two extra HTTP workflows pass |
| Design rationale and two outside-user trials | `DESIGN_RATIONALE.md`, `USER_TEST_PROTOCOL.md` | Rationale included; two qualifying sessions not documented |
| Updated evaluation report | `EVALUATION_REPORT.md`, `TECHNICAL_VERIFICATION.md`, `BOARD_OBSERVATIONS.md` | Updated with actual technical checks and live stored outcomes; limits explicit |
| AI runtime components | No in-product AI | Runtime system prompt/card/prompt suite not applicable under CP2 instructions |
| AI usage guidelines | Root `AI_USAGE_GUIDELINES.md` | Week 12 rules merged via #7; CP2 addendum remains proposed |
| Decisions | Root `DECISIONS.md` | Includes real historical entries, implementation records and prospective rotation via #13; #15 was open at audit |
| Walking skeleton merged PR and all-four session artifact | #8 and #11; `TEAM_EVIDENCE.md` | End-to-end implementation/peer check evidenced; four-member session/worksheet not found |
| Merge-day plan and reflection | `TEAM_EVIDENCE.md` | Actual four-member session artifact not found |
| Contributions and reviews | Graph link, PR/review/issue snapshot | Concrete contributions and approval identified; all-four individual minimums not met by available evidence |
| Plain-text repository URL | `repository.txt` | Included |

## Scope of testing

Fifteen software tests plus seven Worker tests and two automated HTTP scenarios are technical verification, not external-user study sessions. The live board currently contains three agreed topics and three guide versions; labels alone do not establish distinct external people or task timing. The board snapshot and limits are documented separately. CP1's two discovery interviews are preserved and are not counted as CP2 prototype trials.

There is no runtime AI/model call. People provide, check and accept the study content. Development assistance and remaining human disposition/transcript requirements are disclosed in `prompt_logs/2026-11-29-cp2.md`.

## Collaboration evidence

Arvin's issues #8–#10 provide real planning, acceptance criteria and process-gap evidence; his merged PRs cover evaluation, discovery, guidelines and the PR template. Xiao's #11 provides the prototype/deployment; Sean's #12/#14 provide two code fixes/features, and his #11 approval contains substantive checks. `TEAM_EVIDENCE.md` maps these records without treating issue assignment as code authorship or a future schedule as a completed steward turn.

## Package and remaining gaps

Run `python3 cp2/package_submission.py` from the repository root to create ignored local `cp2/Group15_CP2.zip`. The package includes source, CP1 context and current evidence; the generated ZIP is not versioned. It has not been uploaded to E3 by this assistant.

Before claiming full completion, supply two genuine external-group trials, real team-session records, per-member code/steward evidence and the human AI-disposition/transcript record. If submitting the interim package, keep these gaps explicit. Do not manufacture measurements or backdate attendance/approvals.

Requirements: https://csic30216-fall26.denniswang.net/project/cp2/
