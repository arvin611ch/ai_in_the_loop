# Checkpoint 2 — Group 15

**Project:** Study Alignment Board  
**Team:** 蕭群恩 (114950007)、江晟維 (113611097)、王祥麟 (113304035)、簡惟捷 (110654013)  
**Repository:** https://github.com/arvin611ch/ai_in_the_loop  
**Evidence audit:** 2026-11-29  
**Status:** Interim submission package; technical prototype implemented, required human evaluation and collaboration evidence incomplete.

## Prototype

**Live prototype:** https://xiaoce.me/study-board/ — no installation needed. Frontend is published through the personal-site GitHub Pages repository; shared Worker/D1 backend preserves cross-device state. Hosting source and final verification are in `deployment/`.

The prototype implements the CP1 core interaction: two people contribute explanations, expose confidence and disagreement, assign an owner, record a reviewed resolution, and publish a shared guide. See `README.md` for startup and the two-person walkthrough. A single Python HTTP server and SQLite database share state between browsers and persist published snapshots. Refresh uses three-second polling with stale-write protection.

Automated checks exercise thirteen cases, including two HTTP clients. These verify implemented behavior, not whether real study groups find it useful. Browser interaction and the Week 12 demo are not evidenced by those checks.

## Design rationale and evaluation

See `DESIGN_RATIONALE.md`, `EVALUATION_REPORT.md` and the immediately usable `USER_TEST_PROTOCOL.md`. The remote CP1 includes two outside-team discovery conversations from 25 October (PR #5); those inform this design but are not prototype user-testing sessions. No two-session CP2 findings are currently available in the audited repository.

## AI scope

There is **no AI interaction in the product**. Status and publication rules are deterministic; people write and verify content. Under the CP2 instructions, a runtime `CLAUDE.md`, prompt documentation card and ten-case prompt suite are therefore not applicable. The page states that the 15 AI-component points move to prototype (+8) and evaluation (+7). AI-assisted development is disclosed separately in `prompt_logs/2026-11-29-cp2.md`; the thirteen software tests are not represented as prompt tests. AI usage guideline refinements are documented as proposals, with the existing open Week 12 guideline PR preserved as evidence.

## Deliverable map

| Required artifact | Included evidence | Status |
|---|---|---|
| Working prototype and run instructions | `app/`, `tests/`, `README.md` | Implemented and deployed; live API walkthrough passed; human browser walkthrough pending |
| Design rationale and two real-user sessions | `DESIGN_RATIONALE.md`, `USER_TEST_PROTOCOL.md` | Rationale present; 0 documented prototype sessions |
| Updated evaluation report | `EVALUATION_REPORT.md` | Honest interim report |
| Runtime AI documents and prompt suite | No in-product AI | Not applicable |
| Refined AI guidelines | Root guidelines addendum; open PR #7 snapshot | Proposed; team adoption pending |
| Decisions through Phase 2 | Root `DECISIONS.md` | Existing record + explicit implementation proposals; not a complete historical log |
| Walking skeleton merged PR and worksheet | `TEAM_EVIDENCE.md` | Not supplied |
| Merge-day plan and reflection | `TEAM_EVIDENCE.md` | Not supplied |
| Contributor graph | https://github.com/arvin611ch/ai_in_the_loop/graphs/contributors | Link included; four substantive contributors unverified |
| Each student's 2 merged code PRs and 2 substantive steward approvals | PR snapshot + `TEAM_EVIDENCE.md` | Not established |
| Repository URL in plain text | `repository.txt` | Included |

## Before final submission

1. Run two outside-team prototype sessions, preserve observations and measures, and replace pending entries with actual findings. Record consequent design changes and their PRs.
2. Run the browser walkthrough on two sessions/devices and record the outcome.
3. Supply real walking-skeleton/merge-day artifacts and per-member merged code/review evidence. Nobody can satisfy another person's contributions or approvals through generated documents.
4. Have the team review this implementation, decide on the proposed policies/design rules, and merge through the normal PR process. This ZIP includes unmerged local work.
5. Rebuild `Group15_CP2.zip`, inspect its contents, and upload one group ZIP to E3 CP2 by the course deadline.

Source of requirements: https://csic30216-fall26.denniswang.net/project/cp2/
