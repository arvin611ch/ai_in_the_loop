# Published guide evidence · Jackson8787

OpenAI Codex (GPT-6). Relevant input excerpts, verbatim:

> 为什么只有写共同结论而已？

> 所以我们不能改讲稿的那个架构。

Relevant suggestion, verbatim:

> 而且應該保存發布當下的筆記快照，避免後續修改影響歷史版本。

The author asked to implement this proposal while keeping the rehearsal flow. Codex generated the code and tests in this PR. The committed diff preserves the implementation. It adds collapsed note and objection lists, captures only the fields needed for reading, and leaves legacy guides without invented history. The initial comparison used only the summary and would have missed note-only changes. The revised check compares both. A browser run caught a recursive renderer, which was corrected before publication. The cross-version test now changes the note without changing the objection flag, because #33 also includes flagged names in Markdown.

Human line review and any follow-up edits remain pending. No evaluation outcomes are claimed.
