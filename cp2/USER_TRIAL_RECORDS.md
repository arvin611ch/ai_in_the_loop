# External-user trial records

## Participants and source

The project owner confirmed two real participants outside Group 15: U1 used the labels 測試人員Sean and 測試人員Sean-2; U2 used Musk. This mapping is documented in [member-confirmations.md](evidence/member-confirmations.md). Their saved contributions appear in topic 3, “LEFT JOIN 的結果”, in the [board snapshot](evidence/board-snapshot.json).

The records below reconstruct each person's contribution to the same shared task. They are not two controlled baseline/tool comparisons. Individual start/end times, separate session boundaries and facilitator assistance were not logged. The shared outcome appears in guide version 3, published on 29 November 2026 at 13:49:05 UTC (21:49:05 Taiwan time).

## U1 — Sean, also using Sean-2

**Task:** Explain LEFT JOIN, consider a competing explanation and produce a checked conclusion.

**Stored actions:** U1's first note explains that unmatched right-side columns become NULL, with high confidence. Their second note uses the Sean-2 alias, medium confidence and a disagreement flag to add two qualifications: multiple right-side matches can duplicate a left row, and WHERE conditions can remove NULL-extended rows. The topic records U1 as the assigned owner and resolver; guide version 3 is also published under U1's label.

**Observed result:** The stored conclusion covers preservation of left rows, multiple matches, NULL extension and the placement of a condition. The topic is agreed, and the guide version contains that conclusion. This supports completion of the recorded contribution/owner/publication actions, without establishing elapsed time or download success.

**Design finding:** The interface allowed one person to contribute under two labels. The owner's clarification was needed to establish the participant count. The two-name resolution rule is therefore a workflow aid, not identity verification or proof that two people contributed.

## U2 — Musk

**Task contribution:** U2 challenged the simplified explanation in the same topic, using medium confidence and the disagreement flag.

**Stored feedback:** U2 wrote that the behavior is more complicated than “只是補 NULL”, pointing to multiple matches and right-table WHERE conditions. These are substantive observations about the study content rather than a rating of interface quality.

**Observed result:** The note remains visible beside U1's explanations, and its topics are represented in the stored owner conclusion. The record does not show U2 separately resolving the topic, publishing or downloading a guide; those actions are attributed to U1.

**Design finding:** Keeping competing notes visible supports a concrete content discussion. However, the note and final conclusion overgeneralize WHERE behavior. The [SQLite counterexample](evidence/content-check.json) shows why an agreed status still needs reference checking.

## Interpretation and remaining measures

These records now provide outside-user activity and findings for the design rationale. They do not supply the baseline task, completion times, clarification counts or four external participants specified in the original CP1 comparison threshold. The initial two demonstration topics are kept separate and are not counted as user trials. No direct usability quotes about ease, satisfaction or hesitation were supplied.
