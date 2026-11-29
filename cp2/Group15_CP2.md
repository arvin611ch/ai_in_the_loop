# Checkpoint 2 — Study Alignment Board

**Group 15 · CSIC30216 · 29 November 2026**

蕭群恩 (114950007) · 江晟維 (113611097) · 王祥麟 (113304035) · 簡惟捷 (110654013)

**Prototype:** https://xiaoce.me/study-board/

**Repository:** https://github.com/arvin611ch/ai_in_the_loop

## 1. Project overview

Study Alignment Board helps a study group see which exam topics are missing, where explanations disagree, and who is responsible for resolving them. It continues the project proposed in CP1. Members contribute explanations and confidence levels, discuss differences, and record a checked conclusion before publishing a shared study guide.

The prototype is deployed, and its implementation and fixes are merged into `main`. It supports the complete shared workflow and preserves published guide versions. Evaluation currently includes software tests, end-to-end technical checks, a live-board snapshot and a teammate's fresh-clone verification. Two individual external-user trial records and four-member meeting/integration-day records are now included. Comparative measures and parts of the per-person collaboration evidence remain incomplete.

## 2. Core interaction

1. A member adds the exam topics. Topics without notes appear as **not covered**.
2. Members add explanations and self-reported confidence. A member can explicitly flag disagreement.
3. The group assigns an owner to an unresolved topic. After at least two distinct named contributors have added notes, the contributing owner records the checked conclusion.
4. Once every topic is **agreed**, the group publishes and downloads a versioned guide.
5. A new note reopens that topic for review. Previously published guides remain unchanged.

Names are self-reported. An agreed status records the owner's review; it does not establish authenticated identity, unanimous approval or factual correctness.

## 3. Design rationale

The CP1 interviews described incomplete coverage, solutions buried in chat and uncertainty about the latest notes. The board makes coverage, disagreement and ownership visible in one place. It keeps competing explanations separate, requires explicit resolution and preserves guide snapshots.

The revised interface uses expandable topic rows, status filters, a progress indicator and a compact guide history. These changes respond to project-owner feedback; the saved external-user contributions provide content observations, while direct interface-usability measures remain limited. Two confirmed external participants also supplied competing LEFT JOIN explanations, documented in [USER_TRIAL_RECORDS.md](USER_TRIAL_RECORDS.md). The full rationale, alternatives and tradeoffs are in [DESIGN_RATIONALE.md](DESIGN_RATIONALE.md).

## 4. Implementation and verification

The local service uses Python's standard library and SQLite. The hosted version uses a Worker API and D1, with a GitHub Pages frontend under the personal domain. A generator derives the hosted page from the local UI source, and a drift test checks that they remain synchronized. [README.md](../README.md) provides setup, Windows commands and the two-person walkthrough.

| Verification | Result |
|---|---|
| Python suite | 20 tests passed |
| Worker suite | 10 tests passed |
| Two independent HTTP-client workflows | Coverage/owner handoff and reopening/snapshots passed |
| Deployed-board snapshot | 3 agreed topics and 3 guide versions stored |
| Teammate fresh-clone check | Windows setup and end-to-end API workflow reported in issues #8/#9 |

[TECHNICAL_VERIFICATION.md](TECHNICAL_VERIFICATION.md) links the commands and results. [BOARD_OBSERVATIONS.md](BOARD_OBSERVATIONS.md) describes the live snapshot. The software checks establish technical behavior. Participant identity/context comes separately from the owner confirmation and individual trial records; task-time improvement remains unmeasured. [EVALUATION_REPORT.md](EVALUATION_REPORT.md) presents the evidence and its limits.

## 5. Collaboration

GitHub records Arvin's planning and acceptance criteria in issues #8–#10, Xiao's prototype/deployment in PR #11, and Sean's Windows fix and frontend generator in PRs #12/#14. Arvin's code PRs #17/#18 are now merged; his substantive approvals on #15/#16 are now recorded. Sean's approval on #11 explains the workflow and references specific fixes. The Week 12 guidelines and PR template are merged, and the decision log includes a prospective steward rotation.

[TEAM_EVIDENCE.md](TEAM_EVIDENCE.md) maps each contribution, review and issue to the relevant criterion. All four members attended discussions on 21/22 November and merge day on 29 November, as confirmed by the owner; [TEAM_SESSIONS.md](TEAM_SESSIONS.md) links those reports to the actual integration events. A [discussion-based skeleton worksheet](WALKING_SKELETON_WORKSHEET.md) records the confirmed responsibilities and later implementation trail. It does not claim a synchronous four-person coding exercise; complete individual code/steward minimums remain to be established.

## 6. AI scope

The product has no runtime AI interaction. People write the explanations, check references and approve the conclusions; status and publication rules are deterministic. The runtime system-prompt card and prompt-test suite are therefore not applicable under the CP2 instructions. The team’s tool-use policy and development records are included in [AI_USAGE_GUIDELINES.md](../AI_USAGE_GUIDELINES.md) and the [prompt log](../prompt_logs/2026-11-29-cp2.md).

## 7. Submission contents and remaining work

| Deliverable | Location |
|---|---|
| Prototype and run instructions | `app/`, `deployment/`, root README and live URL |
| Design rationale | [DESIGN_RATIONALE.md](DESIGN_RATIONALE.md) |
| Interim evaluation and external-user records | [EVALUATION_REPORT.md](EVALUATION_REPORT.md), [USER_TRIAL_RECORDS.md](USER_TRIAL_RECORDS.md), verification and board-observation reports |
| AI usage guidelines | Root `AI_USAGE_GUIDELINES.md` |
| Required team-session worksheets | [docs/walking_skeleton.md](../docs/walking_skeleton.md), [docs/merge_day.md](../docs/merge_day.md) |
| Decisions and collaboration evidence | Root `DECISIONS.md`, [TEAM_EVIDENCE.md](TEAM_EVIDENCE.md), [TEAM_SESSIONS.md](TEAM_SESSIONS.md), [walking-skeleton worksheet](WALKING_SKELETON_WORKSHEET.md) |
| Evidence files | [evidence/README.md](evidence/README.md) |
| Repository link | [repository.txt](repository.txt) |

The [final-check checklist](FINAL_CHECK.md) maps every rubric category to evidence and open gaps. Arvin’s #17/#18 are now merged into main and included in this source package. They add next-step guidance and a required reference source. The live URL may retain the prior compatible core workflow until the coordinated frontend/API rollout; the source package and tests use the new version.

The remaining work is to supplement the confirmed user/team records with any available timing, session-boundary or detailed worksheet evidence, complete each member’s code/review minimums, and finish the human disposition and full transcript record required by the team’s AI policy. The [user-testing protocol](USER_TEST_PROTOCOL.md) is included for those sessions.

Rebuild the submission with `python3 cp2/package_submission.py`. It creates `cp2/Group15_CP2.zip`, containing the source, CP1 context, reports and evidence. The generated ZIP is ignored by Git and should be rebuilt before submission to E3.

[CP2 requirements](https://csic30216-fall26.denniswang.net/project/cp2/)
