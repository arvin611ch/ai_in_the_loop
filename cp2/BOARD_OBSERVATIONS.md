# Live-board observation record

Read-only snapshot: `evidence/board-snapshot.json`. This report records stored board state. It does not infer identities, group membership, task duration, facilitator assistance or successful downloads from the presence of names and notes.

## Observed state

| Topic | Stored contributors | Owner / current state | Evidence |
|---|---|---|---|
| 示範：交易的原子性（非使用者測試紀錄） | 示範 A, 示範 B | 示範 B / agreed | Two notes and a resolution; explicitly labeled deployment demonstration |
| 功能驗證：LEFT JOIN | 測試 A, 測試 B | 測試 A / agreed | Two notes, a disagreement flag and a recorded resolution; explicitly labeled functional verification |
| LEFT JOIN 的結果 | 測試人員Sean, 測試人員Sean-2, Musk | 測試人員Sean / agreed | Three notes, two disagreement flags and a recorded resolution |

The API returned three publications. Version 2 was saved by 測試 A at `2026-11-29 10:22:25` UTC and includes the first two topics. Version 3 was saved by 測試人員Sean at `2026-11-29 13:49:05` UTC and includes all three. These are publication timestamps, not session start/end times. Earlier versions retain their earlier guide content.

## What this supports

The deployed board contains contributions under multiple names, explicit uncertainty/disagreement, owner resolutions and persistent published guide versions. It supports that these stored outcomes exist. The second and third topics were added after the original deployment demonstration.

## What remains unverified

The application has self-reported names and no authentication or per-event audit history. It cannot establish that the labels represent separate people, that they are outside the project team, the order/timing of every interaction, how much assistance was needed, or whether Markdown was actually downloaded. No browser test transcript or download artifact has been supplied. The first two topics explicitly identify themselves as functional demonstrations; the third does not include enough contextual evidence to classify it as an external-user session.

## Content-review finding

The newest stored guide says a right-table condition in WHERE makes LEFT JOIN equivalent to INNER JOIN. That needs qualification: it holds for predicates that reject NULL-extended rows, but `WHERE r.id IS NULL` instead keeps unmatched rows. A reproducible SQLite counterexample is recorded in `evidence/content-check.json`. This is a study-content issue for humans to resolve, not a contradiction detector implemented by the tool. No live user content was changed during this read-only audit.
