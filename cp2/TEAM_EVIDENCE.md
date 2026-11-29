# Collaboration report

## Sources and contribution overview

This report links the team's work to the repository records available at the audit. The [GitHub snapshot](evidence/github-audit-current.json) contains PR metadata, changed-file lists, review bodies, issues and comments. The [contributor graph](https://github.com/arvin611ch/ai_in_the_loop/graphs/contributors) provides a separate overview; commit totals alone do not establish the nature of a contribution.

| Member | Repository evidence | Work documented |
|---|---|---|
| 江晟維 / arvin611ch | Merged PRs #2/#3/#5/#6/#7; authored and assigned issues #8–#10; initial steward entry | Evaluation planning, discovery evidence, AI rules, PR template, work breakdown and acceptance criteria |
| 蕭群恩 / xiao-0001 | Merged PR #11 and its review follow-ups; earlier PRs #1/#4 | Shared prototype, deployment, interface, tests and checkpoint documentation |
| 王祥麟 / Sean-Fang178 | Merged PRs #12/#14, merged documentation PR #13, follow-up #15 open at audit | Windows fix/README, frontend generator and drift test, rotation proposal, fresh-clone verification and substantive review |
| 簡惟捷 | GitHub handle remains pending in the rotation record | Attribution requires confirmation |

The contributor list also contains Jackson8787. That account approved PR #2, and issue #10 refers to a merge by it. The available records do not confirm its mapping to a named member, so this report leaves that attribution open.

## Planning and acceptance criteria

Arvin's three issues provide concrete coordination evidence:

- [#8 — Main task runs end to end](https://github.com/arvin611ch/ai_in_the_loop/issues/8) defines the CP1 interaction, a minimal walking skeleton, work division and a fresh-clone acceptance condition. Sean's closing comment links #11/#12/#14 and reports 15 passing tests on Windows 11/Python 3.13.11, with a contributed topic and an untouched topic visible to another client.
- [#9 — README setup](https://github.com/arvin611ch/ai_in_the_loop/issues/9) identifies the missing setup, run and test instructions and project-document links. Sean reports following the README from a fresh clone; #12 contains the Windows correction. The issue describes the team's own Week 12 check, rather than feedback from an outside reviewing team.
- [#10 — Steward rotation](https://github.com/arvin611ch/ai_in_the_loop/issues/10) identifies missing handovers and the individual approval requirement. #13 records a prospective rotation, and #15 proposes a second round and documented handovers.

Issue authorship and assignment document planning and ownership of the task. Code authorship is assessed separately through the implementation PRs.

## Implementation and review

[PR #11](https://github.com/arvin611ch/ai_in_the_loop/pull/11) integrates the shared board and hosting. Review identified the Windows encoding error, the tracked generated ZIP, topic-ID validation and duplicated frontend maintenance. The ZIP was untracked and validation added within #11; [#12](https://github.com/arvin611ch/ai_in_the_loop/pull/12) fixes UTF-8 serving and setup instructions; [#14](https://github.com/arvin611ch/ai_in_the_loop/pull/14) adds frontend generation and a drift test. These changes are merged into main.

Sean's APPROVED review on #11 explains the interaction, reports a fresh-clone check and references the ZIP/type-validation fixes. The technical COMMENT reviews on #12/#14 include commands, tested revisions and negative checks. They provide review evidence but are not approvals. Earlier approvals containing only “ok”, generic praise or an empty body remain in the history and do not meet the substantive-comment criterion.

## Individual minimums

| Member | Merged substantive code PRs identified | Substantive APPROVED reviews identified | Steward record |
|---|---|---|---|
| 蕭群恩 | #11: one | None; detailed #12/#14 reviews are COMMENTED | First prospective scheduled turn starts 11/30; no completed CP2 handover recorded |
| 江晟維 | None; the five merged PRs above concern documents, policy and evaluation | None; #1/#4 approvals are short or empty | Initial assignment dated 9/21; no later completed handover found |
| 王祥麟 | #12 and #14: two | One on #11 | Future turn recorded; the available record does not establish a steward assignment at the time of the #11 approval |
| 簡惟捷 | Attribution pending | Attribution pending | Handle pending; prospective schedule only |

The repository therefore documents meaningful shared work, but does not yet establish the required two code PRs and two substantive steward approvals for every member. A scheduled future turn is distinct from a completed turn by the CP2 deadline.

## Team sessions

Issue #8, PR #11 and the fresh-clone report establish an end-to-end implementation and a peer check. No all-four-member walking-skeleton worksheet, attendance record or session reflection was supplied.

Merged fixes demonstrate integration work, but no four-member merge-day record with the plan, attendance and reflection was supplied. These session artifacts remain outstanding alongside the individual evidence gaps above.
