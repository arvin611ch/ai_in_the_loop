# Published guide evidence · Jackson8787

OpenAI Codex (GPT-6). Relevant input excerpts, verbatim:

> 为什么只有写共同结论而已？

> 所以我们不能改讲稿的那个架构。

Relevant suggestion, verbatim:

> 而且應該保存發布當下的筆記快照，避免後續修改影響歷史版本。

The author asked to implement this proposal while keeping the rehearsal flow. Codex generated the code and tests in this PR. The committed diff preserves the implementation. It adds collapsed note and objection lists, captures only the fields needed for reading, and leaves legacy guides without invented history. The initial comparison used only the summary and would have missed note-only changes. The revised check compares both. A browser run caught a recursive renderer, which was corrected before publication. The cross-version test now changes the note without changing the objection flag, because #33 also includes flagged names in Markdown.

The author subsequently confirmed the line-by-line review of 828dabb in #36. No evaluation outcomes are claimed.

## December 24 integration with main

> 好，那我已經把 #24 跟 #39 merge 了，我們接下來處理 #36 的衝突，把它改成 main，測試沒問題之後再 push 上去，交給 Arvin review。

OpenAI Codex (GPT-6) integrated main at 16bc694 into the feature branch at the author's request. The published guide keeps #24’s comparison panel and uses readGuide for both current and older publications. The toggle handler routes comparisons and evidence separately. The Pages copy was regenerated. The guide decision was appended after the existing entries to preserve the steward records.

The retained integration is in this commit. Local checks passed for 38 Python, 25 Worker and 8 root Node tests, both builds, the Chrome collaboration flow and three-version comparisons at 1366 and 390 px. The author’s prior confirmation covers 828dabb. This integration requires a fresh human check.
