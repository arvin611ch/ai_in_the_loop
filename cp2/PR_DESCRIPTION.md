## What and why

Refresh and copy-edit the CP2 submission with the actual merged-main state, stored board outcomes and GitHub collaboration evidence. The earlier reports still described pre-prototype PR statuses and missing evidence that now exists. This update maps Arvin's issues #8–#10, merged implementation/fix PRs and substantive review content; it also preserves a read-only snapshot of the three-topic/three-guide board.

## AI assistance
- Tool and model: OpenAI Codex / GPT-6 (session-provided identity).
- What it generated: updated CP2 reports, audit snapshots, `cp2/verify_workflows.py`, packaging/context-link correction and documentation/log entries.
- Instruction given: check the live-board records, test the workflows, and audit collaboration including Arvin's issues; see `prompt_logs/2026-11-29-cp2.md`.
- What I changed afterwards, and why: the assistant replaced obsolete PR/test statuses with retrieved source evidence, separated technical checks from human studies and kept unverified identities/measurements pending. Human author disposition and line-by-line review are still pending; no human review is claimed by this text.

## How I checked it
- [ ] Human author/reviewer has read every line and can explain it without the AI.
- [x] Current main: 15 Python tests and 7 Worker tests pass, recorded under `cp2/evidence/`.
- [x] Two extra HTTP-client workflows pass: coverage/owner handoff and stale edits/reopening/snapshots; independent reads and database persistence are checked.
- [x] Generated ZIP validated and includes CP1 context so referenced local documents are present. ZIP remains ignored and untracked.
- Runtime prompt tests: not applicable; no runtime AI integration.

## Risks and alternatives

The board snapshot proves stored state; the owner has now separately confirmed two real external participants, the alias mapping and all-four team attendance on 11/21, 11/22 and merge day 11/29. Individual trial and team-session records have been added with that provenance. Timing, controlled-comparison measures and complete per-person code/steward minimums remain limited. Issue ownership is documented as coordination, not reassigned code authorship. A reproducible content check also identifies an overgeneralized LEFT JOIN statement in the existing guide; this audit did not modify any live notes.

## Decision
Decision: retain source snapshots and distinguish measured technical outcomes from human evaluation/collaboration claims.
Why: make the submission current and traceable without inventing missing evidence.
Alternative rejected: counting automated clients or board pseudonyms as external study participants.
Led by: user-requested evidence preparation; human team adoption/review pending.


## Submission editing

The write-ups now use a consistent formal voice and a single overview/deliverable index. Repeated limitations are consolidated, factual claims are linked to their evidence, and a current/historical evidence index is included. The ZIP excludes this PR-description draft while retaining the required source, reports and AI-disclosure records. Internal links and the rebuilt archive are checked separately; no runtime code changes were made during copy editing.


## Final rubric/package check

Added FINAL_CHECK.md with the exact 100-point allocation and unresolved evidence requirements. The archive now has a root START_HERE.txt and repository.txt, and excludes the PR-description draft. #17/#18 were tested separately and remain explicitly pending, so their test counts/features are not attributed to the shipped implementation. The extra workflow helper supplies a source for forward compatibility with #18. No real-user sessions, steward approvals or team attendance were synthesized.


### Latest review response

Arvin's new substantive approvals on #15/#16 are now included in the collaboration audit. His comment's test-count update is handled by keeping shipped main (15/7) separate from isolated #17 (17/8) and stacked #18 (20/10); the pending heads are not represented as merged/deployed. The two-workflow helper supplies the new source field for compatibility with #18. Main’s merged #15 was synchronized into this branch; the decision-log append conflict was resolved by retaining both entries. Fresh-extraction checks pass and their source hashes are recorded.


### Confirmed external participants and team dates

The owner confirmed that Sean/Sean-2 are one real external participant and Musk a second external participant; they are counted as two people. USER_TRIAL_RECORDS.md maps their saved actions separately. The owner also confirmed all-four participation in project discussions on 21/22 November and merge day on 29 November. TEAM_SESSIONS.md combines that confirmation with the GitHub integration sequence; unlogged timings, agendas and roles remain unspecified. The main report, rationale, evaluation, collaboration audit and final checklist are synchronized with these additions.


### Discussion worksheet and responsibilities

The owner clarified the group responsibilities and that the meetings were discussions. A new WALKING_SKELETON_WORKSHEET.md records implementation/review/design roles, the minimal shared task, GitHub workflow questions and lessons supported by the later repository history. It does not present discussion attendance as a synchronous four-person build exercise.


## Final main synchronization

Merged latest main after #17/#18 were integrated, retaining both decision-log sides. The actual packaged implementation now passes 20 Python/10 Worker tests and the two HTTP workflows. Current reports and evidence reflect those merged contributions; earlier isolated results remain historical. The production URL still serves the prior working core workflow pending coordinated frontend/API rollout.
