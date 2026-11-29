# AI-assistance record — 江晟維 (arvin611ch), 2026-11-29

Tool and model: Claude Code, Claude Opus 5.5 (`claude-opus-5-5`).

## What I asked (verbatim)

> 你看一下 ai in the loop 資料夾 然後再建立一個cp2的資料夾，完成它 Link to information: https://csic30216-fall26.denniswang.net/project/cp2/

> 現在應該是我們要pull request? 就是規定每個人都要pull request嗎？你確認是否有這條規定

> 好

## What the AI did

1. Read the repository, the CP2 page and the team-sessions page, and listed every review on PRs #1–#15. It reported that the "per student" minimums exist: 2 merged PRs with substantive code and 2 approvals with a substantive comment for each person. It also found that none of my PRs (#2, #3, #5, #6, #7) contain code and that my three approvals were "ok" or empty.
2. It proposed two small code changes that come from our own `cp2/DESIGN_RATIONALE.md`. The first shows what blocks publishing (PR `arvin/publish-blockers`). The second requires a reference when an owner confirms a resolution (PR `arvin/resolution-source`). I answered 好.
3. It wrote the code, the tests and the DECISIONS.md entries for both. It ran both test suites, rendered the page in a headless browser and clicked the new links through the Chrome DevTools protocol.

## What I kept, changed or rejected

To be filled in by me after I read the diff (see the PR checklist).
