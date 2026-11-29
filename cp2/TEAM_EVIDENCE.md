# Collaboration report

## Sources and contribution overview

This report links the team's work to the repository records available at the audit. The [GitHub snapshot](evidence/github-audit-current.json) contains PR metadata, changed-file lists, review bodies, issues and comments. The [contributor graph](https://github.com/arvin611ch/ai_in_the_loop/graphs/contributors) provides a separate overview; commit totals alone do not establish the nature of a contribution.

| Member | Repository evidence | Work documented |
|---|---|---|
| 江晟維 / arvin611ch | Merged PRs #2/#3/#5/#6/#7; authored and assigned issues #8–#10; initial steward entry; open code PRs #17/#18 | Evaluation planning, discovery evidence, AI rules, PR template, work breakdown and acceptance criteria |
| 蕭群恩 / xiao-0001 | Merged PR #11 and its review follow-ups; earlier PRs #1/#4 | Shared prototype, deployment, interface, tests and checkpoint documentation |
| 王祥麟 / Sean-Fang178 | Merged PRs #12/#14, merged documentation PRs #13/#15 | Windows fix/README, frontend generator and drift test, rotation proposal, fresh-clone verification and substantive review |
| 簡惟捷 | Design responsibility confirmed by the owner; GitHub handle remains pending | Design contribution recorded; code/account attribution remains unresolved |

The contributor list also contains Jackson8787. That account approved PR #2, and issue #10 refers to a merge by it. The available records do not confirm its mapping to a named member, so this report leaves that attribution open.

## Planning and acceptance criteria

Arvin's three issues provide concrete coordination evidence:

- [#8 — Main task runs end to end](https://github.com/arvin611ch/ai_in_the_loop/issues/8) defines the CP1 interaction, a minimal walking skeleton, work division and a fresh-clone acceptance condition. Sean's closing comment links #11/#12/#14 and reports 15 passing tests on Windows 11/Python 3.13.11, with a contributed topic and an untouched topic visible to another client.
- [#9 — README setup](https://github.com/arvin611ch/ai_in_the_loop/issues/9) identifies the missing setup, run and test instructions and project-document links. Sean reports following the README from a fresh clone; #12 contains the Windows correction. The issue describes the team's own Week 12 check, rather than feedback from an outside reviewing team.
- [#10 — Steward rotation](https://github.com/arvin611ch/ai_in_the_loop/issues/10) identifies missing handovers and the individual approval requirement. #13 records a prospective rotation, and #15, now merged, adds a prospective second round and documented handovers.

Issue authorship and assignment document planning and ownership of the task. Code authorship is assessed separately through the implementation PRs. Arvin has since opened [#17](https://github.com/arvin611ch/ai_in_the_loop/pull/17) (publication-blocker guidance) and [#18](https://github.com/arvin611ch/ai_in_the_loop/pull/18) (required resolution source). Both contain application code and tests, but remain open at the final check and are not counted as merged contributions.

## Implementation and review

[PR #11](https://github.com/arvin611ch/ai_in_the_loop/pull/11) integrates the shared board and hosting. Review identified the Windows encoding error, the tracked generated ZIP, topic-ID validation and duplicated frontend maintenance. The ZIP was untracked and validation added within #11; [#12](https://github.com/arvin611ch/ai_in_the_loop/pull/12) fixes UTF-8 serving and setup instructions; [#14](https://github.com/arvin611ch/ai_in_the_loop/pull/14) adds frontend generation and a drift test. These changes are merged into main.

Sean's APPROVED review on #11 explains the interaction, reports a fresh-clone check and references the ZIP/type-validation fixes. Arvin has also submitted substantive APPROVED reviews on #15 and #16: #15 discusses the dates and handover limitations, while #16 identifies test-count updates, new code contributions and decision-log conflict handling. These two reviews are included in the updated audit. The technical COMMENT reviews on #12/#14 include commands, tested revisions and negative checks. They provide review evidence but are not approvals. Earlier approvals containing only “ok”, generic praise or an empty body remain in the history and do not meet the substantive-comment criterion.

## Individual minimums

| Member | Merged substantive code PRs identified | Substantive APPROVED reviews identified | Steward record |
|---|---|---|---|
| 蕭群恩 | #11: one | None; detailed #12/#14 reviews are COMMENTED | First prospective scheduled turn starts 11/30; no completed CP2 handover recorded |
| 江晟維 | None merged; #17/#18 are substantive code candidates awaiting review/integration | Two on #15/#16 with specific comments; earlier #1/#4 approvals remain short or empty | Initial assignment dated 9/21 covers the current recorded period; no later completed handover found |
| 王祥麟 | #12 and #14: two | One on #11 | Future turn recorded; the available record does not establish a steward assignment at the time of the #11 approval |
| 簡惟捷 | Attribution pending | Attribution pending | Handle pending; prospective schedule only |

The repository therefore documents meaningful shared work, but does not yet establish the required two code PRs and two substantive steward approvals for every member. A scheduled future turn is distinct from a completed turn by the CP2 deadline.

## Team sessions

The owner has confirmed that all four members attended project discussions on 21 and 22 November, and participated in merge day on 29 November. [TEAM_SESSIONS.md](TEAM_SESSIONS.md) combines this attendance/date confirmation with the traceable PR sequence, fixes and checks. It was compiled retrospectively, with exact times and unrecorded roles left unspecified.

The walking-skeleton implementation is linked through issue #8 and merged #11, with the Windows correction and frontend-sync changes in #12/#14 and a teammate fresh-clone check. The [discussion-based planning worksheet](WALKING_SKELETON_WORKSHEET.md) now records the owner-confirmed roles: Xiao leads implementation, Arvin/Sean review and 簡惟捷 handles design. It links problems and lessons to GitHub evidence while leaving unrecorded live-coding turns unspecified.

The merge-day record now describes actual integration and review events rather than a future rotation plan. It does not treat meeting attendance as authorship of every merged change or as proof of an earlier steward turn.

## Final-check update

PR #16 contains the updated reports and reproducible verification script, while #17/#18 contain new product code. All three remain open at this check. #16 may provide a second substantive test/tooling contribution for its author if accepted, but the final classification belongs to the course reviewers. Open PRs are kept separate from completed merged-code evidence. See [FINAL_CHECK.md](FINAL_CHECK.md) for the rubric-level checklist.
