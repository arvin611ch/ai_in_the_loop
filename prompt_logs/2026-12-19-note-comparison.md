# Note comparison and review

OpenAI Codex, GPT-6. Instruction excerpt reproduced verbatim.

> 好，那我們就繼續優化多人協作的部分，尤其是筆記比較、意見分歧跟整理共同結論這幾個地方，一樣用剛剛的模擬資料來測試。

The user subsequently requested three distinct course examples in place of the repetitive 100-topic local sample. Local fixtures are synthetic and excluded from the PR. The retained model output is the diff against fda11dd in app/index.html, deployment/pages/index.html and tests/browser-flow.js. The comparison reuses the existing resolution form to preserve unsaved work. The revised view keeps the existing conclusion visible during comparison.

Local verification included python3 -m unittest discover -s tests (27 passed), node --test deployment/backend/tests/*.test.mjs (17 passed) and Edge browser-flow, browser-navigation and browser-recovery on Python and local Wrangler. A separate disposable Python room exercised simulated statistics, editing and economics notes. This is software verification only. Human acceptance is pending.

## Follow-up on longer discussions

> 我想要你给我的案例它里面的笔记数量多一点，大概二十个。然后你再操控两个来试做看看，这样子协作系统会不会有什么问题。然后没问题的话，我们再把这个版本push上去

OpenAI Codex, GPT-6. The follow-up keeps a synthetic snapshot under tests/fixtures/simulated-courses.json for reproducibility. All names, notes and classroom scenarios in that fixture are fictional. It contains no participant logs, timestamps or database keys. Do not use these examples as evaluation evidence.

The retained output is the diff from ec84c2d. The first paired run failed with “Comparison closed after sync”. The revision restores selected note IDs, flags updated contributions and adds excerpts to the selectors. Human assessment remains pending.

Run `node tests/browser-collaboration.cjs PORT` with Playwright available to Node and Microsoft Edge installed. Use a disposable local Python or Wrangler port. Each run creates a new synthetic room. The script synchronizes two independent browser contexts at the first write, retries the rejected draft after refresh, and checks both comparison recovery and the published guide. Two post-fix runs passed per backend. The 27 Python and 17 Worker tests and the three existing browser scenarios also passed.

## Wide screens and error text

OpenAI Codex (GPT-6). User feedback excerpts:

> 然后确实错误讯息有时候用英文，有时候用中文，我们把它全部都改成用中文好了。

> 我現在傳給你的這張圖片，是這個網頁在 16:9 的螢幕上面會遇到的排版問題。因為我們之前可能是在 Codex 內建的瀏覽器測，所以沒有發現它右半邊的部分沒有延伸過去

The reviewer accepted the limits in #23 and requested consistent Traditional Chinese messages as a follow-up. The retained code is the diff from 7ac2784 in app/index.html, its generated Pages copy, and tests/browser-navigation.js. The UI translates errors after checking for stale edits, preserving the recovery path. Removing the width cap fixes the uneven margins seen in Edge. The navigation test reproduced the issue at 1920 pixels before the fix. The comparison CSS moved to avoid an overlap with #24. Human review of these changes is pending.

## December 20 review follow-up

OpenAI Codex (GPT-6). User prompt:

> 我已经发讯息到群组了，然后开始你讲一下我的PR修改流程还有哪些没达标的，我们赶快来做。

The retained output is the diff from 91fe5c2 in app/index.html, deployment/pages/index.html, tests/browser-recovery.js and tests/browser-navigation.js. It follows [#21](https://github.com/arvin611ch/ai_in_the_loop/pull/21#discussion_r4988076282) and [#22](https://github.com/arvin611ch/ai_in_the_loop/pull/22#discussion_r4988085343). A timed-out save may have committed, so the editor keeps the draft and requires a fresh read instead of resending it. The search uses literal matches on the original text to retain correct positions. Edge reproduced both issues before the fixes and passed the new cases afterwards. Human review and disposition are pending. These earlier comments do not establish a completed revision cycle on #25.

## December 20 owner change regression

OpenAI Codex (GPT-6). User prompt shared with #28:

> 我们先把系统，就还有那个什么，还有 GitHub那方面的作业先完成。这个后面再来就行了。刚才有人说他有留一些 comment，麻烦大家看一下。你去看一下有哪些部分是我这边要做的

[Review on #25](https://github.com/arvin611ch/ai_in_the_loop/pull/25#pullrequestreview-6424857113) requested an ownership change during comparison. The diff from c568ee9 in tests/browser-collaboration.cjs adds the transfer in both directions. Two Edge sessions verified that A lost the submit action, B saw blank fields and A recovered both private fields on reassignment. No application change was needed. The author’s subsequent checks are recorded below.

## December 20 manual review of 8c17073

Codex summarized 簡惟捷’s spoken feedback from the local simulation. He found it easier to compare the two writers’ confidence and notes side by side than to scroll between them while drafting a joint conclusion. After loading the update, the comparison stayed open with both selections, the conclusion and the source intact.

When 阿哲 took ownership, 小禾 could no longer submit the conclusion. The draft was no longer visible. Returning ownership to 小禾 restored both fields. 簡惟捷 also reviewed the earlier improvements described in the walkthrough. The three observations above cover the manual scenarios he reported. This was an author check using synthetic notes, separate from the external user evaluation.

簡惟捷 confirmed that he understands the purpose and behavior of the changes and wants to keep the current design. The side-by-side view lets him check the differences in confidence and content while drafting the conclusion. Peer re-review is pending.
