# Design rationale

## Problem and evidence

Study Alignment Board addresses a coordination problem in small study groups: posting notes does not tell the group whether a topic is complete, whether explanations conflict, or who will resolve an uncertain answer.

The CP1 revision in [PR #5](https://github.com/arvin611ch/ai_in_the_loop/pull/5) reports two LINE conversations held on 25 October. 盧同學, a second-year 百川 student preparing for Probability with three peers, described notes that appeared finished but contained formulas without problem types, buried solutions and unclear versions. 林同學, a second-year CS student preparing Database Systems with two friends, described an omitted topic and discussions that had to be repeated because the result was not recorded. Both groups checked disagreements against external evidence such as slides or executed queries.

The second group divided work less formally and reported fewer coverage problems. This limits the project's likely usefulness for groups that study independently and meet only to discuss questions. The [original CP1 account](evidence/CP1_REMOTE_2026-11-29.md) is retained as discovery evidence.

## Interaction decisions

| Decision | Rationale | Tradeoff |
|---|---|---|
| Separate not covered, low confidence, disputed, needs review and agreed | A posted explanation is not evidence of complete or shared understanding | More states to learn than a done checkbox |
| Let people flag disagreement explicitly | Preserve competing explanations rather than silently merging them | Conflicts remain invisible if nobody flags them |
| Require two named contributors and a contributing owner to resolve a topic | Make the review and handoff observable | Adds work and does not establish identity or unanimous agreement |
| Reopen review when a new note is added | Prevent an old conclusion from appearing current after new evidence | Even minor additions require review |
| Publish only when all topics are agreed | Make incomplete preparation visible before producing a guide | Partial-guide export is not supported |
| Preserve published snapshots | Give the group a stable record of each published result | Older guides can differ from the live board |

The conclusion field is free text. Members are expected to record how they checked an answer, but the system does not validate references or subject-matter correctness. The source package now includes the required reference field from #18; free-text references still require human checking.

## Shared implementation

The local prototype uses one Python service and SQLite database; the deployed API uses a Worker and D1. Both keep the same interaction rules. Three-second polling provides a simple shared view, and version checks reject stale edits. The interface preserves a draft while its form has focus. This avoids silent overwrites at the cost of a short synchronization delay and an explicit retry when a topic changes during editing.

Browser-only storage was unsuitable because it would not share records between devices. Automatic AI merging was also excluded: it could conceal the disagreement the group needs to inspect. The product instead leaves content decisions with the members.

## Interface revision

Project-owner feedback described the original interface as too generic. The revision replaces the large introductory banner, rounded cards and pill labels with a compact reading workspace: expandable topic rows, text status labels, local filters, a desktop progress sidebar and guide-version history. The core review and publication rules remain unchanged.

## External-user observations

The owner confirmed two real users outside Group 15 in the saved LEFT JOIN topic: U1 used Sean/Sean-2, and U2 used Musk. The [individual trial records](USER_TRIAL_RECORDS.md) distinguish their contributions and link the confirmation and board snapshot.

U1 expanded the initial explanation to include multiple right-side matches and a WHERE-condition qualification. U2 explicitly challenged the simplified explanation and used the disagreement flag. Their saved notes show that competing explanations can remain visible while an owner records a shared result. They do not provide a direct ease-of-use rating or completion-time comparison.

One design limitation is concrete: two different labels were used by the same person. The contributor-name rule supports the workflow but does not prove two-person participation; the participant count required separate confirmation. Another is that agreement did not guarantee factual precision: the final WHERE explanation still needs the qualification recorded in the evaluation report.

The required source field proposed in #18 is consistent with these reference-checking concerns, but the report does not claim that it was caused by feedback unless the decision record says so. It is now merged into the source package.

## Evaluation status

Discovery evidence, project-owner feedback, the two confirmed individual external trials and technical checks now inform this rationale. Controlled outside-group comparisons, task timing and direct usability observations remain limited. Future sessions should examine whether members understand “needs review”, find the owner controls and use the disagreement flag rather than returning to chat; [USER_TEST_PROTOCOL.md](USER_TEST_PROTOCOL.md) provides the procedure.
