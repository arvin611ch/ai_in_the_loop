# Design rationale

## Evidence used

The merged CP1 revision in PR #5 reports two outside-team LINE discovery conversations on 2026-10-25: 盧同學, a second-year 百川 student preparing Probability in a group of four; and 林同學, a second-year CS student preparing Database Systems with two friends. The source text is preserved in `evidence/CP1_REMOTE_2026-11-29.md`. This is reported discovery evidence, not newly conducted CP2 testing.

盧同學 described notes that appeared finished but contained formulas without problem types, buried solutions and unclear latest versions. 林同學 described an exam topic everyone assumed another member had covered and discussion results that had to be derived again. Both described resolving disagreements against external evidence (slides or executed queries). The second group divided work less formally and reported the coverage problem less often, limiting how broadly we can generalize.

## Implemented interaction choices, pending team review

| Choice | Reason and evidence | Alternative / tradeoff |
|---|---|---|
| Separate uncovered, low confidence, disputed, needs review and agreed | CP1 discovery suggests posted notes do not establish completeness or correctness | A done checkbox is faster but hides uncertainty |
| Humans explicitly flag disagreement | CP1 deliberately excludes AI merging that could conceal contradictions | No automatic detection; users may fail to flag conflicts |
| Require two named note contributors and an assigned contributing owner to resolve | Makes the two-person handoff observable and prevents single-note auto-approval | Adds work; two names do not prove two identities or consensus |
| New notes clear the current resolution | A conclusion must not remain silently valid after new evidence | Minor additions also reopen review; test with users |
| Block publication until all topics are agreed | Prevents a guide from silently omitting unsettled topics | Strict gate may frustrate users who want a partial guide |
| Preserve publication snapshots | Discovery raised uncertainty about latest versions and lost outcomes | The live board and old guide can differ; versions are numbered |
| Single shared SQLite service with polling and version checks | Small runnable implementation, durable shared state and no external setup | Up to three-second delay, one board per database, no authenticated identities |

The resolution is free text: reviewers should record the reference or executable example used. A dedicated source field remains a candidate improvement; this implementation does not claim to enforce factual checking. These choices were produced in an AI-assisted implementation session, not attributed to a historical team meeting.

## Required prototype-testing findings

No outside-team prototype-testing records were found in the local checkout or audited GitHub PR list. Accordingly there are no observed CP2 findings or validated usability improvements to report yet. The two discovery interviews above cannot substitute for the required two prototype sessions.

Use `USER_TEST_PROTOCOL.md` for Session S1 and S2. For each actual finding, add participant pseudonyms, observed task, behavior/quote, severity, chosen change, rejected alternative, and a linked decision/PR. Preserve surprising and negative findings as well as successes. Specifically test whether users understand “needs review”, whether the owner gate is discoverable, and whether they use the disagreement flag rather than returning to chat.


## Later interface revision requested by the project owner

On 2026-11-29 the owner asked for a less generic visual design. The revised frontend uses a compact white workspace, fine dividers, expandable topic rows, a desktop progress sidebar and text-based status labels. View filters help focus on unresolved or disputed topics; published guides are listed as versions with expandable content. The existing confidence, disagreement, ownership and review rules remain the same. This revision follows the owner's feedback, not findings from the two required external-user sessions; those sessions are still pending.
