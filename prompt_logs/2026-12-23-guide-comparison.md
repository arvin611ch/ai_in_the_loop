# Guide comparison follow-up, 2026-12-23

Tool and model: OpenAI Codex (GPT-6).

## Instruction

> 今天是我的 Steward，麻煩先處理 #28、#33、#34、#35 的 review，另外自己的 #24、#29 也要修改一下。

## Implementation record

The original guide comparison was added in `a14f85f`. The follow-up `fbf4b8c` keeps Markdown subheadings under their topic and highlights the changed text. Those changes respond to the two cases in the [original review](https://github.com/arvin611ch/ai_in_the_loop/pull/24#pullrequestreview-6424493468). The original model transcript was unavailable when this record was added.

The December 23 follow-up adds this record for the review and leaves the comparison implementation as tested in `fbf4b8c`. The four comparison tests and Pages sync test passed locally. The author's line review was still pending when this paragraph was first written; it is recorded in the PR checklist, and the CRLF section below is the one change made after it.

## CRLF fix, 2026-12-23

Sean's steward check on #24 reported that `opening an older comparison uses its own
predecessor and renders once` fails on a Windows checkout with `core.autocrlf=true`.
Reproduced by converting `app/index.html` to CRLF on `af73391`: 3 of 4 tests pass and
the fourth raises `TypeError: handler is not a function`. The cause is line 41, which
searches `app/index.html` for the literal `"$('#list').addEventListener(\n        'toggle'"`.
`indexOf` returns -1 on a CRLF file and the following `slice` then takes the wrong range.

The read now normalises line endings, which was Sean's suggestion. All 4 tests pass on an
LF checkout and on the same CRLF checkout that failed before. Converting `app/server.py`,
`deployment/backend/worker/index.js` and `deployment/pages/index.html` to CRLF as well left
the Python suite passing, so this test was the only thing in the repository affected.

The repository has no `.gitattributes`, so every checkout depends on the member's own
`core.autocrlf`. `* text=auto eol=lf` would prevent this class of problem, but that is a
team decision and is not in this pull request.

## What I kept, changed or rejected

Kept the comparison implementation as generated in `a14f85f` and `fbf4b8c`. Nothing in
it was rewritten by hand, and the two findings from the first review were fixed through
the tool rather than patched afterwards.

Changed one line in `tests/guide-comparison.test.mjs` in `6850cc6`, after reproducing
the CRLF failure Sean reported rather than taking the report at face value.

Rejected nothing from the tool's output. Left out of this PR: a repository-wide
`.gitattributes`, which would prevent the whole class of line-ending problem but is a
team decision and not mine to make inside a feature PR.

## 2026-12-24: merged main after #33 and #34

`main` moved to `1f2a6f5`. The merge conflicts only in `DECISIONS.md`, where this PR and
#33 both append an entry. Both are kept, in date order: the 2026-12-19 comparison proposal
before #33's 2026-12-20 entry, which matches the chronological order of the surrounding
section.

#33 and this PR are coupled by one literal. #33 adds a `Disagreement flagged by:` line to a
confirmed topic, and `guideChanges` splits topics with a lookbehind on
`\nSource: ...\n\nReviewed by: ...`. The flagged line sits between the conclusion and
`Source:`, so the split still ends a topic in the right place. Nothing in either suite
tested the two together: the comparison helper built guides without the flagged line, and
#33's fixture never goes through `guideChanges`.

Two tests now cover it. One checks that a guide with flagged lines in both topics still
splits, that an unchanged flagged topic cancels out and that the two topics do not merge
into one section. The other checks that withdrawing a flag shows up as a change. Both were
confirmed to fail when the flagged line is moved below `Reviewed by:`, which is the
ordering that would break the split, while the four earlier tests stay green.

Suites after the merge: 37 Python, 24 Worker and 6 root Node tests, and
`deployment/sync_pages.py` reports no difference.
