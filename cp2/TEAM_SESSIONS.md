# Team discussions and merge day

## Dates and participation

All four members—蕭群恩, 江晟維, 王祥麟 and 簡惟捷—participated in project discussions on 21 and 22 November and in the merge-day discussion on 29 November 2026, as confirmed by the project owner. The owner clarified that the meetings were discussions, not a synchronous four-person coding exercise. The [confirmation record](evidence/member-confirmations.md) supplies these attendance and date details; the repository provides the implementation and integration evidence below.

| Date (Taiwan) | Activity | Record |
|---|---|---|
| 21 November, Saturday | Project discussion | Four-member attendance confirmed; exact agenda and times not retained |
| 22 November, Sunday | Project discussion | Four-member attendance confirmed; exact agenda and times not retained |
| 29 November, Sunday | Merge-day discussion and CP2 integration review | Four-member participation confirmed; related PRs, reviews and checks recorded in GitHub |

This account was compiled on 29 November from the confirmation and repository history. The earlier meetings are recorded as discussions, without implying that the executable prototype was already complete. Individual code and review contributions are mapped in [TEAM_EVIDENCE.md](TEAM_EVIDENCE.md).

## Walking-skeleton artifact

[Issue #8](https://github.com/arvin611ch/ai_in_the_loop/issues/8) defines the minimum shared task: member A adds an explanation and confidence level; member B reads the same board and distinguishes a covered topic from an untouched one. Arvin supplied the acceptance criteria and work breakdown.

[Merged PR #11](https://github.com/arvin611ch/ai_in_the_loop/pull/11) provides the implementation. [#12](https://github.com/arvin611ch/ai_in_the_loop/pull/12) fixes Windows serving/setup, and [#14](https://github.com/arvin611ch/ai_in_the_loop/pull/14) adds frontend generation and a synchronization check. Sean's closing comment on issue #8 reports a fresh-clone Windows verification of the shared task. The technical workflows reproduce the corresponding states.

The implementation and peer check are therefore traceable. The [planning worksheet and implementation follow-through](WALKING_SKELETON_WORKSHEET.md) records responsibilities, the minimum task, problems and lessons. It distinguishes discussion from subsequent coding; a live-coding turn record was not captured.

## Merge day — 29 November

The integration goal was a runnable shared board, its fixes and CP2 materials in the common repository. GitHub records the following sequence:

1. #7/#6 integrated the Week 12 AI guidelines and PR template.
2. #12 and #14 brought the Windows correction and generated-frontend check into the prototype branch.
3. #11 merged the working prototype into main, and #13 recorded the initial prospective steward rotation.
4. #15 added the second-round, handover and alternate-reviewer proposal. Review identified further questions about its dates and agreement threshold.
5. #16 contains the revised reports and verification records. #17/#18 remained pending at this check and are not listed as completed product integrations.

### Checks and integration issues

The merged implementation passes 15 Python tests, 7 Worker tests and the two independent HTTP workflows. Review identified the default-encoding crash, a tracked generated ZIP, topic-ID validation and duplicated frontend maintenance; the corresponding fixes are linked above.

Synchronizing #15 into #16 produced an append conflict in DECISIONS.md. Both entries were retained, preserving the rotation amendment and the CP2 evidence record.

### Reflection

The integration work highlighted three practical needs: verify setup across platforms, check generated files for drift, and preserve independent decision-log additions when resolving conflicts. Reviews should refer to the tested revision, and frontend/API rollouts should be coordinated when an input contract changes, as proposed in #18.

The sequence and technical observations are reconstructed from repository events. Exact session times, live speaking/coding roles, a contemporaneous rollback plan and a verbatim four-person reflection were not retained. They are left unspecified rather than attributed to individual attendees.
