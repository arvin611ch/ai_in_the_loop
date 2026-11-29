# Team discussions and merge-day record

## Participants and provenance

The project owner confirmed that all four members participated: 蕭群恩, 江晟維, 王祥麟 and 簡惟捷. The [confirmation record](evidence/member-confirmations.md) supplies attendance and dates; GitHub supplies the implementation, integration and review history. This document was compiled retrospectively on 29 November 2026. It is not presented as contemporaneous minutes.

| Date (Taiwan) | Activity | Supported details |
|---|---|---|
| 21 November 2026, Saturday | Project discussion meeting | All four attended, as confirmed by the owner; exact agenda and times not recorded |
| 22 November 2026, Sunday | Project discussion meeting | All four attended, as confirmed by the owner; exact agenda and times not recorded |
| 29 November 2026, Sunday | Merge day / CP2 integration | All four participation confirmed; GitHub records the integrated prototype, fixes, process documents and review exchanges |

The earlier meetings are recorded as project discussions, not relabeled as completed coding sessions. Roles in the code and review history are listed separately in [TEAM_EVIDENCE.md](TEAM_EVIDENCE.md).

## Walking-skeleton artifact

The smallest end-to-end task is defined in [issue #8](https://github.com/arvin611ch/ai_in_the_loop/issues/8): A adds a topic explanation and confidence; B reads the same board and distinguishes covered from untouched topics. Arvin supplied the acceptance criteria and work breakdown.

The implementation artifact is [merged PR #11](https://github.com/arvin611ch/ai_in_the_loop/pull/11), with [#12](https://github.com/arvin611ch/ai_in_the_loop/pull/12) fixing Windows setup/serving and [#14](https://github.com/arvin611ch/ai_in_the_loop/pull/14) checking frontend synchronization. Sean's closing comment on issue #8 reports a fresh-clone Windows check of that task. Current technical verification also reproduces the shared states.

This provides the implemented skeleton and its peer check. No separate timed worksheet identifies who performed each coding turn in a synchronous four-person skeleton session; the November 21/22 attendance confirmation does not establish that the executable skeleton was already complete then.

## Merge day — 29 November

**Goal:** Integrate a runnable shared board, its fixes and CP2 materials into the common repository.

**Integration sequence, reconstructed from GitHub:**

1. The Week 12 AI-guideline and PR-template updates were merged through #7/#6.
2. #12 and #14 integrated the Windows correction and generated-frontend check into the prototype branch.
3. #11 merged the working prototype into main; #13 recorded the initial prospective rotation.
4. #15 subsequently added the second-round/handover/alternate proposal. Its dates and team-agreement threshold remain subjects of review.
5. #16 contains the refreshed reports and verification records. #17/#18 were still pending at this report's check and are not listed as completed product integrations.

**Checks and issues:** The merged implementation passes 15 Python and 7 Worker tests, and the two HTTP workflows. Review found and addressed the default-encoding crash, the tracked generated ZIP, topic-ID validation and frontend drift. Concurrent additions to DECISIONS.md produced a conflict when #15 was synchronized into #16; both entries were retained instead of choosing one side wholesale.

**Technical reflection:** Cross-platform setup, generated artifacts and appended decision records all needed explicit integration checks. A merged PR and an approval should be linked to the exact tested revision. Future feature rollouts need synchronized frontend/API changes, especially the required source field in #18.

**Record limits:** The order above comes from repository events, not a pre-recorded meeting agenda. Exact session times, live speaking/coding roles, a contemporaneous rollback plan and a verbatim four-person reflection were not captured. This record establishes the reported meeting participation and the traceable integration work without assigning unrecorded actions to individual attendees.
