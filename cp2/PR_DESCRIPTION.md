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

The board snapshot proves stored state, not unique external participants, task duration or successful downloads. Issue ownership is documented as planning/coordination, not reassigned code authorship. The two required outside-group sessions, all-four team sessions and per-person rubric minimums are still not established. A reproducible content check also identifies an overgeneralized LEFT JOIN statement in the existing guide; this audit did not modify any live notes.

## Decision
Decision: retain source snapshots and distinguish measured technical outcomes from human evaluation/collaboration claims.
Why: make the submission current and traceable without inventing missing evidence.
Alternative rejected: counting automated clients or board pseudonyms as external study participants.
Led by: user-requested evidence preparation; human team adoption/review pending.


## Submission editing

The write-ups now use a consistent formal voice and a single overview/deliverable index. Repeated limitations are consolidated, factual claims are linked to their evidence, and a current/historical evidence index is included. The ZIP excludes this PR-description draft while retaining the required source, reports and AI-disclosure records. Internal links and the rebuilt archive are checked separately; no runtime code changes were made during copy editing.
