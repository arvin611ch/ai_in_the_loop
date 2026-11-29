# AI Usage Guidelines

> Working draft for Week 3. The team will revise these guidelines as the project and its risks become clearer.

## 1. Planned AI tools and permitted uses

### OpenAI Codex

We will use OpenAI Codex to:

- brainstorm and compare implementation or architecture options before the team makes a decision;
- generate small boilerplate components, first-draft unit tests, and documentation drafts; and
- help diagnose reproducible development errors or explain unfamiliar code.

We will not use Codex to:

- make the final architecture, product, or merge decision for the team;
- generate authentication, authorization, secrets-handling, payment, or other security-sensitive code without a human designing and carefully reviewing it; or
- merge code, approve a pull request, or replace the required human review.

All AI-generated material must be understood, edited as needed, and verified by a team member before it enters the repository. If the team wants to introduce another AI tool or a materially different use, we will first discuss it and update this document through a pull request.

## 2. Documenting AI interactions

Each team member maintains an individual prompt engineering log. A log entry is required whenever an AI interaction produces code, tests, documentation, configuration, user-facing text, or a decision that is retained in the project. The entry records:

- the prompt and relevant model output verbatim;
- the tool and model used;
- what was kept, changed, or rejected; and
- the human judgment behind that choice.

One-off syntax lookups or debugging questions do not need a log entry unless their output is committed or changes a project decision.

Every pull request states whether AI contributed to the change. When it did, the description identifies the tool used and the related prompt-log entry; it does not need to duplicate the full transcript. If an AI suggestion changes the team's actual design, scope, workflow, or evaluation approach, the reasoning is also recorded in `DECISIONS.md`. `DECISIONS.md` is the collaboration record for significant team choices, while the prompt log records the interaction itself.

## 3. Resolving disagreements about AI output quality

The current code steward has final responsibility for deciding whether AI-assisted work is ready to merge. A decision to merge requires evidence, not a vote: the change must pass the relevant tests and checks, meet the pull-request review requirements, follow the project's conventions, and be explainable by someone other than the person who prompted the AI.

For a disagreement about correctness, the team will reproduce the behavior and add or run a test that distinguishes the competing claims. For a disagreement about style, the existing formatter, linter, and documented project conventions take precedence. If evidence does not settle a significant disagreement, the code steward makes the final call and records the choice and rationale in `DECISIONS.md`.


## 4. CP2 implementation addendum — proposed 2026-11-29

This addendum is an AI-assisted proposal for team review, not a claim of a completed team policy meeting. The Week 12 revision in open PR #7 is preserved in `cp2/evidence/WEEK12_GUIDELINES_PR7.md`; reconcile these proposals with that PR before merging. The original Week 3 policy remains above.

- Distinguish development assistance from runtime AI: this prototype calls no model. AI-generated implementation must still be disclosed by file and prompt-log reference in its PR.
- Do not generate research participants, user quotes, timings, PR approvals, attendance or historical decisions. Discovery interviews must not be relabeled as prototype testing. Missing evidence is explicitly marked pending.
- For retained code, include the actual check command and observed result. State whether verification is automated, browser-based, or with outside-team users; one does not stand in for another.
- Have a human reviewer explain the state transitions, publication gate and concurrent-update behavior in their own words, then leave a specific question, concern or tested observation before approval.
- Do not put grades, private chats, credentials or identifying user-test recordings into prompts or committed fixtures. Use non-sensitive examples and pseudonyms.
- The proposed larger prototype generation in this change extends the Week 3 small-boilerplate scope. The team must decide whether to accept that scope change, review the generated work and record its decision before merging. No human adoption or approval is implied by this addendum.
