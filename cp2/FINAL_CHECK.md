# Final submission check

This checklist follows the [published CP2 rubric](https://csic30216-fall26.denniswang.net/project/cp2/). It identifies evidence and remaining work; it is not a predicted grade or a certification of full marks.

## Rubric coverage

The product contains no runtime AI. The published rubric therefore reallocates the AI-component points to the prototype (+8) and evaluation (+7).

| Criterion | Points | Evidence in this package | Remaining requirement |
|---|---:|---|---|
| Working prototype | 23 | Live board, local setup, 15 Python tests, 7 Worker tests, two HTTP workflows and stored guides | Direct browser/download validation and the Week 12 demo record are not supplied |
| Design rationale and user testing | 10 | CP1 discovery evidence, decisions, alternatives and interface rationale | Two confirmed external participants now have individual trial records; separate timing/session boundaries and direct usability measures were not logged |
| Interim evaluation | 17 | Measured technical outcomes, board snapshot, content finding and explicit limits | Controlled external-group baseline/tool measures remain uncollected |
| Code contributions | 15 | Merged #11 for Xiao and #12/#14 for Sean; code and tests available for review | Arvin's #17/#18 remain open; each person's two merged-code minimum is not established, and the fourth member's attribution remains unresolved |
| Review quality and steward role | 15 | Detailed reviews; Sean's substantive approval on #11 and Arvin's two on #15/#16 | Two substantive approvals made as steward for every member, with actual assignments/handoffs |
| Decisions log | 10 | Historical entries, implementation choices and prospective rotation | Retrospective meeting/merge-day record now included; completed handoffs still need evidence, and merged #15 retains deadline/agreement questions |
| Team sessions | 10 | End-to-end skeleton PR and peer check; owner-confirmed four-member meetings on 11/21–22 and merge day on 11/29 | Discussion-based worksheet and responsibilities are now recorded; live-coding turns, exact times and a contemporaneous merge plan/reflection were not captured |
| **Total** | **100** | | |

The current package is a runnable, documented interim submission. The evidence above does not establish every full-mark requirement. The owner-confirmed human trials and team activities are now recorded separately from technical checks; missing timing or per-person rubric evidence is not filled by inference.

## Per-person evidence still to complete

The detailed mapping is in [TEAM_EVIDENCE.md](TEAM_EVIDENCE.md). Based on merged records at this check, Xiao has one identified code PR, Sean has two, and Arvin has two open code PRs. PR #16 includes new verification/tooling code and may provide another contribution if accepted. Four-member meeting participation is confirmed separately and is not used as a substitute for code authorship. The fourth member's GitHub identity/contributions still need confirmation.

Approval records are assessed separately from comments or merge actions. A future rotation schedule does not establish that a steward turn occurred before the deadline. The team policy also requires the human author's disposition of generated work and the full prompt/output record; remaining placeholders in the new PRs need the authors' own completion.

## Pending changes and release consistency

| PR | Purpose | Check result | Release status |
|---|---|---|---|
| #15 | Second steward round and handover rules | Documentation reviewed; schedule extends beyond the published 14 December CP3 deadline | Merged into main; synchronized into this branch with both decision-log entries preserved |
| #16 | Updated reports, evidence and technical-workflow script | Current package includes these proposed reports and tools | Open; reports are not yet merged into main |
| #17 | Show the next unmet requirement and publication blockers | 17 Python + 8 Worker tests passed in an isolated checkout | Open; feature is not claimed as deployed |
| #18 | Require a reference source for a resolution | 20 Python + 10 Worker tests passed; the two extra workflows also pass with a supplied source | Open and stacked on #17; feature is not claimed as deployed |

The package preserves the currently merged product implementation rather than silently importing unreviewed PR heads. If #17/#18 are integrated, regenerate the frontend, rerun the suites and workflows, refresh the reports and redeploy. For #18, publish the new source-input frontend before or with the API change; old open tabs need to refresh because the old form sends no source field.

## File and technical checks

- [x] Official rubric rechecked, including the no-runtime-AI allocation.
- [x] Live personal-domain page and shared API respond successfully.
- [x] Runtime source is consistent with the main implementation described in the reports.
- [x] Local and generated Pages frontend match apart from the configured API base.
- [x] Current and historical evidence are indexed separately.
- [x] Generated ZIP is ignored and untracked; the PR-description draft is excluded.
- [x] CP1 context, source, reports, guidelines, decision log and plain-text repository URL are included.
- [x] The official worksheet paths `docs/walking_skeleton.md` and `docs/merge_day.md` are included; their limits and retrospective status are explicit.
- [x] Report links and ZIP contents checked; no Git metadata, database files or credentials included.
- [x] Extracted-package tests and workflows pass; see [packaged-verification.json](evidence/packaged-verification.json).

## Before E3 submission

1. Add any additional session measures or per-person contribution evidence available before the deadline; keep the confirmed participant/team records linked to their sources.
2. Have the relevant humans review/approve the pending changes; avoid treating this technical checklist as their approval.
3. Rebuild `Group15_CP2.zip` after the last change and use the package's root `START_HERE.txt` to locate the main report.
4. Upload one group ZIP to E3 CP2. This workflow has prepared the artifact but has not uploaded it.
