# Merge day worksheet

**Date:** 29 November 2026 (Taiwan)
**Participants:** 蕭群恩, 江晟維, 王祥麟 and 簡惟捷, confirmed by the project owner.
**Record type:** Retrospective record of the confirmed merge-day discussion and separately traceable repository integration. A contemporaneous timed agenda and driver-rotation log were not retained.

## Goal and plan

The integration goal is a clean main branch that runs the CP1 shared-board task from the README. The relevant [DECISIONS.md entry](../DECISIONS.md) records the merge-day goal, actual integration and open work. The following order is reconstructed from PR events, not presented as a plan written before the meeting.

| Order/status | Change | Outcome |
|---|---|---|
| Completed | #7/#6 | Week 12 guidelines and PR template integrated |
| Completed | #12 then #14 | Windows correction and frontend generation/sync check integrated into the prototype branch |
| Completed | #11 then #13 | Prototype merged into main; prospective rotation recorded |
| Completed | #15 | Rotation follow-up merged; date/agreement questions remain documented |
| Ready/pending | #16 | Reports, confirmed user/team records and verification tools; human merge pending |
| Completed in order | #17 then #18 | Publication guidance and required resolution source integrated after decision-log conflict fixes; coordinated website rollout pending |

## Conflicts and checks

DECISIONS.md additions conflicted when #15 was synchronized into #16 and #17. Both independent entries were preserved. The fixed #17 branch was then synchronized into #18; product/test sources were unchanged by those conflict resolutions.

The currently shipped implementation passes 20 Python tests, 10 Worker tests and two independent HTTP workflows. The extracted submission package also passes those checks. Candidate #110 passed 17/8 and stacked #18 passed 20/10 in isolated checkouts; these counts are not attributed to main until the relevant code is integrated.

A teammate's fresh-clone Windows verification is recorded in issues #8/#9. Download-completion and a complete live driver-rotation log are not available.

## Outcome and remaining work

The prototype and earlier fixes run on main, and the source/deployment evidence is traceable. At this check #17/#18 are merged; #16 remains the final report/tooling PR, so open-PR cleanup is not yet complete. #17 was integrated before #18; main has been retested at 20/10 and the report counts updated. Coordinated frontend/API publication follows separately.

## Reflection

The integration evidence highlights the value of explicit acceptance criteria, cross-platform setup checks, generated-file synchronization and preserving both sides of an appended decision log. These are technical observations from the work, not a verbatim account of each attendee's comments. The full dates, roles and source records are in [TEAM_SESSIONS.md](../cp2/TEAM_SESSIONS.md).
