# Room export follow-up, 2026-12-23

Tool and model: OpenAI Codex (GPT-6).

> 今天是我的 Steward，麻煩先處理 #28、#33、#34、#35 的 review，另外自己的 #24、#29 也要修改一下。

The [review on #29](https://github.com/arvin611ch/ai_in_the_loop/pull/29) supplied two follow-ups. Use the browser's local calendar date for the download filename, since session files are filed by local date. Keep `exportedAt` as a UTC timestamp. Drop the `hidden` storage flag because the board state only supplies visible topics.

The app and generated Pages copy contain the same changes. The Node tests verify that the exported JSON omits the invitation code and storage flag, preserves the example data, and uses the local date at midnight. The Pages sync check passed. Author line review is pending.
