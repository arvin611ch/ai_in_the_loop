# AI-assistance record — 江晟維 (arvin611ch), 2026-12-20, README handoff

Tool and model: Claude Code, Claude Fable 5.2 (`claude-fable-5-2`).

## What I asked (verbatim)

> 你看一下ai in the loop Please check https://csic30216-fall26.denniswang.net/project/cp3/ for more information.  完成它

## What the AI did

1. It reviewed PR #20 after the merge, from a fresh clone of `main` at 3dc0e97, and posted the findings as a comment on #20.
2. For the README findings it wrote the edits in this PR: the clone command, the browser-test paragraphs, the pointer to the Cloudflare deployment in `README.md`, and the Node version in `deployment/cloudflare/README.md`.

## What each edit was checked against

- Clone command: `gh repo view` reports `main` as the default branch.
- "Every request should return HTTP 200": every `send()` call in `tests/browser-flow.js` uses the default status 200, and line 47 checks that the stale note's submit button is disabled.
- `browser-collaboration.cjs`: line 3 requires `playwright`, line 29 launches `process.env.BROWSER_CHANNEL || 'msedge'`, and lines 19 to 28 create the room before the browser starts. An AI run without Edge failed with "Chromium distribution 'msedge' is not found" after the room existed. With `BROWSER_CHANNEL=chromium` it passed.
- `@playwright/cli`: the npm registry lists `playwright-cli` as that package's `bin`. The AI did not install it. It ran the three page-function tests through its own Playwright wrapper, and they passed on the Python server.
- Node version: `npm view wrangler@4.176.0 engines` returns `node >=22.19.0`.
- Cloudflare path: `deployment/cloudflare/README.md` says one Worker serves `app/index.html` and the API, and line 41 says not to copy the Pages file there.

## 2026-12-23: run lines for the other two scripts

What I asked (verbatim):

> 這樣就好了？ 我跟他們說了

What the AI did: it read xiao-0001's review of 2026-12-23, which withdrew the install-command request and asked for the run lines of `tests/browser-recovery.js` and `tests/browser-navigation.js`. It added the two lines to the block in `README.md` and one sentence saying the files can run in one session or alone.

Check the AI ran: it started the Python server on a disposable database and called each of the three files with a Playwright page, which is what `run-code` does, in headless Chromium through the `playwright` npm package. All three passed with a fresh page for each file, and all three passed one after another on the same page. It still did not install `@playwright/cli`, so the `playwright-cli` commands themselves remain unrun.

## What I kept, changed or rejected

I posted this as my author's review on the PR on 2026-12-23 ([review](https://github.com/arvin611ch/ai_in_the_loop/pull/34#pullrequestreview-6476317405)). Claude Code drafted the wording when I asked for it (`#34 #35 一樣給我comment 我親自去留`), and I posted it under my name.

> Kept: all five edits, and the warning that `browser-collaboration.cjs` creates its room before it opens the browser.
>
> Changed: nothing by hand.
>
> Rejected: adding an install command for `playwright-cli` that nobody has run. The README names the package and stops there.
>
> Not done: xiao asked for a tested install command and a run command for each of the three scripts. That is still open, and so is saying that Node 22.19 applies to Wrangler only. I have not run the browser tests myself.
