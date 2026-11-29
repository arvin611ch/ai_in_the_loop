# Collaboration evidence audit

The updated GitHub snapshot is `evidence/github-audit-current.json`. It includes all PR metadata, changed-file lists, review bodies, issue bodies and issue comments available at retrieval. Earlier evidence snapshots are retained as history, not treated as current status.

Repository: https://github.com/arvin611ch/ai_in_the_loop
Contributor graph: https://github.com/arvin611ch/ai_in_the_loop/graphs/contributors

## Documented work, including Arvin's issue ownership

| Contributor | Evidence | Supported role |
|---|---|---|
| 江晟維 / arvin611ch | Merged PRs #2, #3, #5, #6, #7; authored/assigned issues #8, #9, #10; initial steward entry | Evaluation plan, discovery evidence, team AI rules/PR template, problem decomposition and acceptance criteria; initial steward |
| 蕭群恩 / xiao-0001 | Merged PR #11; source/deployment work and review follow-ups within it; earlier PRs #1/#4 | Runnable prototype, hosting, interface revision, tests and CP2 documentation |
| 王祥麟 / Sean-Fang178 | Merged PRs #12/#14; merged documentation PR #13; open follow-up #15 at audit | Windows crash fix/README, frontend generator and drift test, rotation proposal, fresh-clone verification and substantive review |
| 簡惟捷 | GitHub handle remains pending in merged rotation entry | Contributions cannot reliably be attributed until the identity is confirmed |

The contributor endpoint also lists Jackson8787. PR #2 records an approval under that handle and issue #10 mentions a merge by that account; this audit does not assume it is 簡惟捷 without confirmation. Commit totals alone do not establish substantive code contributions.

### Arvin's issues and their outcomes

- [#8 — Main task runs end to end](https://github.com/arvin611ch/ai_in_the_loop/issues/8): Arvin specified the CP1 interaction, smallest walking skeleton, division of work and fresh-clone acceptance condition. Sean's closing comment links merged #11/#12/#14 and reports 15 passing tests on Windows 11/Python 3.13.11, with covered and untouched topics visible to another client.
- [#9 — README setup](https://github.com/arvin611ch/ai_in_the_loop/issues/9): Arvin identified missing setup/run/test instructions and project-document links. Sean reports following the README from a fresh clone; #12 supplies the Windows correction. The issue explicitly says this was the team's own Week 12 check, not feedback from an outside reviewing team.
- [#10 — Steward rotation](https://github.com/arvin611ch/ai_in_the_loop/issues/10): Arvin identified the missing handovers and per-student approval requirement. #13 adds a prospective rotation; #15 proposes a second round and more auditable handovers. Future scheduled turns are not evidence that a turn already occurred by CP2.

These issues are real coordination and acceptance-criteria evidence. Their authorship/assignment should not be converted into authorship of code delivered by another member.

## Per-person rubric audit

| Member | Merged substantive code PRs identified | Substantive APPROVED reviews identified | Steward evidence |
|---|---|---|---|
| 蕭群恩 | #11: one | None found; substantive reviews on #12/#14 were COMMENTED. Approvals on #3/#5/#7/#13 contain only generic praise | Prospective first scheduled turn starts 11/30; no completed CP2 handover found |
| 江晟維 | None found; five merged PRs listed above are documentation/policy/evaluation work | None found; earlier approvals on #1/#4 are short or empty | Initial steward recorded 9/21; actual later handover not found |
| 王祥麟 | #12 and #14: two distinct fixes/features | One on #11, explaining the interaction and pointing to concrete fixes; other technical review is COMMENTED | Future scheduled turn recorded; no evidence establishing that the #11 approval was made while formally serving as steward |
| 簡惟捷 | Not attributable from available evidence | Not attributable | Handle pending; future schedule is not a completed turn |

This table describes the available repository evidence, not a claim that the two-code-PR/two-steward-approval minimum is met for everyone. A substantive approval exists on #11; AI-assisted COMMENT reviews are not counted as approvals. The original generic approvals are preserved as history but do not meet the stated substantive-comment requirement.

## Team sessions

Issue #8 and merged #11 establish an end-to-end implementation plus a peer fresh-clone check. They do not establish a synchronous all-four-member walking-skeleton session, worksheet, attendance or reflection. No such artifact was found.

The repository now shows integration work and merged fixes. No four-member merge-day attendance record, merge-plan entry with actual session details or reflection was found. A future rotation plan does not replace either session.

Do not backdate missing sessions. If they happened elsewhere, append a dated recollection and corroborating links; if they did not happen, retain the gap explicitly.
