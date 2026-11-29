# Study Alignment Board — Group 15

Live: **https://xiaoce.me/study-board/** — shared D1-backed board, no local setup required.

A shared study board for making topic coverage, confidence, disagreement and ownership visible. No in-product AI, API keys, third-party Python packages or build step.

## Run

Requires Python 3.10+ (verified on Python 3.14.7). From this repository:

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

Fourteen tests cover states, validation, ownership, persistence, publication snapshots, concurrent writes and two HTTP clients. See `cp2/evidence/automated-tests.txt`. Browser visual and usability testing still require human execution; see `cp2/USER_TEST_PROTOCOL.md`.

## Scope and limitations

One shared board per database. No accounts, access control, edit/delete UI, automatic contradiction detection, unanimous approval, per-topic source field or live cursors. Names are self-reported. Disagreement must be flagged by a human. Serve only trusted classroom participants with non-sensitive sample data; this development HTTP server is not a public deployment. The server determines status and publication eligibility, even if a browser sends a crafted request.

## CP2

Start at `cp2/Group15_CP2.md`. Build the evidence/source ZIP with:

```sh
python3 cp2/package_submission.py
```

The generated ZIP stays local and is ignored by Git; rebuild it immediately before uploading to E3. It is an interim package with explicit missing human evidence, not a claim of full rubric compliance. Implementation and hosting source have been pushed to `xiao/cp2-prototype`. No PR has been approved or merged for this implementation by the assistant. See `deployment/README.md` for the live deployment and verification record.
