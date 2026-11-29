# Live-board observations

This report describes the read-only [board snapshot](evidence/board-snapshot.json). It records stored outcomes and is supplemented by the owner-confirmed [external-user trial records](USER_TRIAL_RECORDS.md).

## Stored topics

| Topic | Contributor labels | Owner | Status |
|---|---|---|---|
| 示範：交易的原子性（非使用者測試紀錄） | 示範 A, 示範 B | 示範 B | Agreed |
| 功能驗證：LEFT JOIN | 測試 A, 測試 B | 測試 A | Agreed |
| LEFT JOIN 的結果 | 測試人員Sean, 測試人員Sean-2, Musk | 測試人員Sean | Agreed |

The first two topics contain two notes each; the third contains three. All three include a recorded conclusion, and the notes retain the disagreement flags submitted before resolution.

## Published guides

The API returned three guide versions. Version 2, published by 測試 A at `2026-11-29 10:22:25` UTC, contains the first two topics. Version 3, published by 測試人員Sean at `2026-11-29 13:49:05` UTC, contains all three. Earlier versions retain their earlier content. Publication timestamps do not provide session start/end times.

## Interpretation

The snapshot confirms that the deployed service stores separate explanations, owner resolutions and successive guide versions. The owner has since confirmed that 測試人員Sean and 測試人員Sean-2 are one real person, while Musk is a second real person, and that both are outside Group 15. This [confirmation](evidence/member-confirmations.md) establishes the participant mapping; it is not inferred from the number of labels. The API has no authentication, per-event audit history or download-completion log, so session timing, facilitator assistance and successful file downloads remain unverified.

The first two topics explicitly identify themselves as demonstrations or functional verification. The third is now linked to two confirmed external participants and their individual activity records. The two aliases for Sean count as one person. No controlled comparison or independently timed session boundary is inferred from these stored contributions.

## Content finding

The newest guide overgeneralizes the effect of a right-table WHERE condition on LEFT JOIN. NULL-rejecting predicates remove unmatched rows, but `WHERE r.id IS NULL` keeps them. A reproducible [SQLite counterexample](evidence/content-check.json) is included. This is a content-review finding for the group to resolve; the live notes were not changed during the audit.
