## What and why

Build the CP1 Study Alignment Board into a shared working prototype: two people add explanations and confidence, flag disagreements, assign an owner, record a verified conclusion and publish a guide. Includes the local Python/SQLite implementation, the deployed Worker/D1 API, a redesigned frontend, and an honest interim CP2 package. Live: https://xiaoce.me/study-board/. Design and hosting decisions are recorded in `DECISIONS.md`.

## AI assistance
- Tool and model: OpenAI Codex / GPT-6 (session-provided identity).
- What it generated: `app/`, `tests/`, `deployment/`, CP2 documentation/package helper and proposed additions to guidelines/decisions. See `prompt_logs/2026-11-29-cp2.md`.
- Instruction given: Continue CP2 from the course requirements and CP1, deploy under xiaoce.me, push progress to the shared repository, then revise the visual design. Prompts and retained-output references are in the log.
- What I changed afterwards, and why: The user requested a less generic visual design; the assistant revised it to expandable topic rows, status filters and a compact reading layout. The assistant also closed SQLite connections, added stale-write protection, reconciled the latest main decisions/guidelines, and corrected the ZIP helper for the newly renamed lowercase PR template. Human line-by-line review and the author's own disposition of generated work remain pending; these are not presented as completed human checks.

## How I checked it
- [ ] I read every line of this change myself and can explain it without the AI — pending human author/reviewer verification.
- [x] Automated checks: 14 Python tests and 7 hosted-backend tests pass; JavaScript syntax and local/deployed frontend source consistency checked.
- [ ] Prompt changed? Not applicable: the product contains no runtime AI interaction.
- Live checks: personal-domain page loads; API GET and CORS preflight pass; explicitly labeled demo data completed two contributions, dispute, owner assignment, resolution and guide publication against D1. Deployment identifiers and evidence are in `deployment/README.md`.
- Browser visual/usability validation and the two required outside-team prototype sessions remain pending. CP1 discovery interviews are not counted as prototype tests.

## Risks and alternatives

This is a public classroom prototype with self-reported names and one shared board, not authenticated membership or unanimous approval. A human must flag disagreement and check the conclusion. Topics require two distinct contributor names and a contributing assigned owner before resolution. New notes invalidate the live conclusion; prior published guides remain immutable snapshots. Version checks reject stale writes. Hosting uses a separate API because GitHub Pages cannot run the Python service; browser-only local storage was rejected because it cannot share cross-device state.

CP2's human collaboration evidence (per-person substantive code PRs, steward approvals and team sessions) remains incomplete. The documentation labels those gaps instead of inventing evidence. The full verbatim prompt transcript and human disposition still need to be supplied under the team policy.

## Decision
Decision: Keep humans responsible for study content; use deterministic shared state, explicit review and guide snapshots. Serve the personal-domain frontend through existing GitHub Pages and the durable API through Worker/D1.
Why: Preserve CP1's coverage/disagreement/ownership workflow while making it usable by two people without local setup.
Alternative rejected: AI-generated merged explanations and browser-only storage.
Led by: Implementation requested by 蕭群恩; generated with Codex. Team design adoption and steward review are pending.


## Review follow-up

The generated ZIP is no longer versioned; packaging remains available for local E3 submission. Python rejects boolean/non-integer topic IDs, backed by a regression test. The Windows UTF-8 fix is supplied separately in PR #12 targeting this branch; its isolated checkout passed 13 tests here, and human approval/integration remains pending. Frontend-copy generation is a nonblocking follow-up.
