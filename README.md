# Study Alignment Board — Group 15

Try the [live study board on Cloudflare](https://study-alignment-board.iamsean2017.workers.dev/). For a classroom rehearsal, create a new study group and share its invite link with your partner.

A shared study board for making topic coverage, confidence, disagreement and ownership visible. No in-product AI, API keys, third-party Python packages or build step.

## Setup

Requires Python 3.10+ (verified on Python 3.14.7 and on Windows with Python 3.13.11). Nothing else to install.

```sh
git clone https://github.com/arvin611ch/ai_in_the_loop.git
cd ai_in_the_loop
```

On Windows, use `python` (or `py`) wherever this README says `python3`.

## Run

From the repository root:

```sh
python3 -m app.server
```

Open http://127.0.0.1:8000 in two browser sessions. Each person enters a distinct name. Both sessions use the same server and SQLite database; changes poll every three seconds. Names are stored per tab, so two tabs may represent different demo users. Changes persist after a server restart.

For two devices on a trusted local network:

```sh
python3 -m app.server --host 0.0.0.0 --port 8000
```

Both devices open `http://<server-LAN-IP>:8000`. Allow the port through the local firewall if needed. Use one server, not a separate database on each device. Stop with Ctrl-C. Optional `--db /path/to/demo.sqlite3` selects a separate board.

## Two-person demo

1. Alice adds “Database transactions”. It appears as 尚未涵蓋. Open the topic row, then “新增筆記與整理結論” to contribute.
2. Alice adds an explanation, confidence low. Bob sees 信心偏低.
3. Bob adds a competing explanation and checks the disagreement box. The topic becomes 有分歧.
4. Assign Bob as owner. Bob checks a reference, writes the agreed explanation including how it was verified, and confirms it.
5. The topic becomes 已確認. Publish the guide and download Markdown.
6. Add another note: the topic reopens and publishing is blocked until reviewed again. The old published snapshot remains available.

At least two distinct named contributors must add notes to each topic; the assigned owner must be one of those contributors and records the resolution. This is an explicit review workflow, not unanimous voting or an identity guarantee. High confidence alone never means agreement.

If another person changes a topic while you edit, submission rejects the stale version. Copy the draft, click outside the form and synchronize, review the newest notes, then submit again. Automatic refresh pauses rendering while a topic form has focus to preserve drafts.

## Verification

```sh
python3 -m unittest discover -s tests -v
```

Twenty tests cover states, validation, ownership, persistence, publication snapshots, concurrent writes and two HTTP clients. See `cp2/evidence/automated-tests-current.txt` and `cp2/TECHNICAL_VERIFICATION.md`. Browser visual and usability testing still require human execution; see `cp2/USER_TEST_PROTOCOL.md`.

## Scope and limitations

One shared board per database. No accounts, access control, edit/delete UI, automatic contradiction detection, unanimous approval, automatic source verification or live cursors. Names are self-reported. Disagreement must be flagged by a human. Serve only trusted classroom participants with non-sensitive sample data; this development HTTP server is not a public deployment. The server determines status and publication eligibility, even if a browser sends a crafted request.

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
