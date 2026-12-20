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

## What I kept, changed or rejected

To be filled in by me after I read the diff (see the PR checklist).
