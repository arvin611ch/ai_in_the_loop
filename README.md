# Study Alignment Board — Group 15

Try the [live study board on Cloudflare](https://study-alignment-board.iamsean2017.workers.dev/). For a classroom rehearsal, create a new study group and share its invite link with your partner.

A shared study board for making topic coverage, confidence, disagreement and ownership visible. No in-product AI, API keys, third-party Python packages or build step.

## Setup

Requires Python 3.10 or newer. The CP3 local server was tested with Python 3.11 on macOS.

```sh
git clone https://github.com/arvin611ch/ai_in_the_loop.git
cd ai_in_the_loop
```

On Windows, use `python` (or `py`) wherever this README says `python3`.

## Quick rehearsal

```sh
python3 -m app.server --demo
```

Open the printed URL in two independently opened tabs or browser profiles. The two demonstration names are 小安 and 小宇. Enter a different one in each tab and confirm reuse. The first topic is published. The second topic has a disagreement. As 小宇, check the example query and confirm the conclusion with a source. Publish the updated guide and compare it with version 1. Starting with `--demo` again creates a separate room. Keep the original link if you want to revisit it. The sample records are fictional. Use a fresh, empty room for external participants.

## Run

From the repository root:

```sh
python3 -m app.server
```

Open http://127.0.0.1:8000/ in two browser profiles. Room 1 contains the original demo data if you reopen an existing SQLite file. SQLite adds the room and activity tables on startup. Use `--db /path/to/demo.sqlite3` for a separate file.

For two devices on a trusted local network, run one server with `python3 -m app.server --host 0.0.0.0 --port 8000`. Open it through the host computer's LAN address on both devices before copying the invitation. A loopback link works only on the host. Stop with Ctrl-C.

## Two-person demo

1. Alice opens the group selector at the top of the navigation, creates a study group, and shares the invitation link or twelve-digit code with Bob.
2. Bob joins under a different nickname. The board remembers the name in the current tab across reloads. Opening a copied link in a fresh tab lets the second person enter another name. A duplicated tab may copy session storage. Click the current name to change it.
3. Alice creates a topic and writes a note with low confidence. Bob opens the topic and adds a competing explanation with the disagreement checkbox selected.
4. Assign Bob from the member list. Bob opens his tasks, checks the evidence and records a conclusion with its source.
5. Publish the guide and download Markdown. Edit a note or change the owner. The topic reopens while the published version stays intact.

Visible tabs check the room revision once a second. An unchanged board returns a small status response. A change in another tab on the same origin can trigger an immediate refresh. Returning to a hidden tab also refreshes it. If another writer changes an open topic, load the latest version and compare it with the restored draft before submitting again. Drafts stay in the same tab across reloads. Only the creator can remove an empty topic. Removing it hides it from the board.

## Verification

Run these commands from the repository root. Use Node 24 for the Worker tests, including the SQLite migration and rollback cases. Earlier versions without the SQLite test adapter skip those cases.

GitHub Actions (`.github/workflows/tests.yml`) runs the Python tests on Linux and Windows and the Worker tests on Node 24 for every pull request. The Worker job fails if any SQLite case is skipped. The Playwright browser flows are not part of CI.

```sh
python3 -m unittest discover -s tests -v
cd deployment/backend
node --test tests/*.test.mjs
node scripts/build.mjs
```

The browser tests are optional. Start a local server on a disposable database first, for example `python3 -m app.server --db /tmp/browser-test.sqlite3`, because two of them create rooms.

`tests/browser-flow.js`, `tests/browser-recovery.js` and `tests/browser-navigation.js` are each one async function that takes a Playwright page. Run them from the repository root with Playwright CLI and Chrome. `playwright-cli` comes from the npm package `@playwright/cli`. Each `run-code` line below runs one file. They can run one after another in the same session, or one at a time.

```sh
playwright-cli open http://127.0.0.1:8000/ --browser chrome
playwright-cli run-code "$(cat tests/browser-flow.js)"
playwright-cli run-code "$(cat tests/browser-recovery.js)"
playwright-cli run-code "$(cat tests/browser-navigation.js)"
playwright-cli close
```

`browser-flow.js` creates a test room with sample notes. Every request in it should return HTTP 200. When the other person saves first, the test checks that the stale note cannot be submitted, then checks draft recovery after loading the latest version and after a reload, note comparison, publication, reassignment and mobile task search. `browser-navigation.js` changes no room.

`tests/browser-collaboration.cjs` is a standalone Node script. It needs the `playwright` npm package where Node can find it. It starts Microsoft Edge unless `BROWSER_CHANNEL` names another installed browser. It creates a room with three topics and 60 notes before it opens the browser, so a missing browser still leaves that room behind.

```sh
BROWSER_CHANNEL=chrome node tests/browser-collaboration.cjs 8000
```

After editing `app/index.html`, run `python3 deployment/sync_pages.py` from the repository root. Apply the SQL migration in `deployment/backend/drizzle/0001_board_parts.sql` before deploying the new Worker and then the generated Pages file. See the [Worker handoff](deployment/backend/README.md) before rolling back.

The live board at https://study-alignment-board.iamsean2017.workers.dev is deployed another way. One `npx wrangler deploy` in `deployment/cloudflare/` publishes `app/index.html` and the Worker together, and it does not use the Pages file. See the [Cloudflare deployment](deployment/cloudflare/README.md).

## Long notes and guides

In 讀書指南, expand 與第 1 版比較 on version 2 to see what changed since version 1. Each later version compares with its immediate predecessor. The two columns show the old and new Markdown sections, including sources and reviewers. Matching sections are hidden even if reordered. The comparison keeps headings within their topic and highlights changed text when a title uniquely identifies the topic in both versions. This view never changes the downloaded guides.

Run `node --test tests/guide-comparison.test.mjs` to check the comparison logic.

Open a topic and use the write shortcut to focus the editor. Longer text opens as a three-line preview. Expand it in place or open reading mode. The reader formats headings, list markers, quotes, bold, inline code and fenced code. Raw HTML stays text. The 8,000 character limit counts Unicode code points. A combined emoji can use several code points.

Each room supports 200 active topics and 100 guide versions. Each topic holds up to 100 notes. At the limit you can still edit notes, remove an empty topic to free a slot, or resubmit the latest guide unchanged.

Republishing returns the current version when both the guide text and the saved notes are unchanged. A changed title, conclusion, source, reviewer, disagreement flag or note can produce a new snapshot after confirmation. The comparison panel checks only the guide text, so two versions with different notes can show identical text. The Worker shows the room's serialized storage estimate and warns at 85 percent of its 12 MB application limit. This does not guarantee that every deployment can handle a 12 MB payload.

## Export a room

Open 讀書小組 and choose 匯出小組資料 JSON to save the room as last synced. The file includes topics, saved notes, conclusions, members’ display names, published guides and the most recent activity available on the board (up to 1,000 entries). Keep it within your group if it contains classmates’ work. The export omits the invitation code and unsent drafts. There is no import option.

## Scope and limitations

Use nicknames and non-sensitive examples in trusted groups. Anyone with the link can read and contribute. Member IDs distinguish records, but participants choose their own names and can reuse a name. The development server is for local use. Humans flag disagreements and verify sources. The topic owner alone confirms a conclusion, so a confirmed topic can still hold notes marked as disagreeing. The published guide names those members in a `Disagreement flagged by:` line under the topic's conclusion. A member who objected without ticking the box is not named. Two different contributor names and a contributing owner are required for confirmation.

In a published guide, expand a topic's notes or flagged disagreements to see what people wrote at publication time. Editing a note later does not erase it from older versions. The Markdown download stays concise. Anyone with room access can read the saved notes. Older guides without a snapshot say so. Each new version uses more of the room's storage allowance.

The activity view exports the latest 1,000 successful actions per room as JSON, newest first. Each record includes a UTC timestamp, nickname, action, topic ID and title where applicable, and a disagreement flag for note submissions and edits. Use a separate room per trial. Record baseline time, facilitator interventions and clarification questions separately. Board actions alone cannot establish whether the tool improved outcomes.

## Project documents

- [`EVALUATION_PLAN.md`](EVALUATION_PLAN.md) — what the tool is for and how we will test it with outside study groups
- [`DECISIONS.md`](DECISIONS.md) — significant team decisions, including the current code steward
- [`AI_USAGE_GUIDELINES.md`](AI_USAGE_GUIDELINES.md) — which AI tools we use, how we log them, and how AI-assisted PRs are reviewed
- [`cp1/Group15_CP1.md`](cp1/Group15_CP1.md) — CP1 problem statement, interviews and design sketch

## CP2

For the checkpoint write-up and deliverable index, start at [cp2/Group15_CP2.md](cp2/Group15_CP2.md). The final rubric and packaging check is [cp2/FINAL_CHECK.md](cp2/FINAL_CHECK.md). Build the evidence/source ZIP with:

```sh
python3 cp2/package_submission.py
```

The generated ZIP stays local and is ignored by Git; rebuild it immediately before uploading to E3. It is an interim package with explicit missing human evidence, not a claim of full rubric compliance. Implementation and hosting source, the Windows fix and frontend generation are merged into `main` via #11, #12 and #14. Current collaboration evidence is mapped in `cp2/TEAM_EVIDENCE.md`. See `deployment/README.md` for the live deployment and verification record.
