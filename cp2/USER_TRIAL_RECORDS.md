# External-user trial records

## Participants and method

Two people outside Group 15 tried the shared LEFT JOIN task. Participant U1 used the labels 測試人員Sean and 測試人員Sean-2; participant U2 used Musk. The project owner confirmed this mapping and their outside-team status in the [participant confirmation record](evidence/member-confirmations.md). U1's two aliases are counted as one person.

The account below combines that confirmation with the saved notes, owner conclusion and guide in the [board snapshot](evidence/board-snapshot.json). Both participants worked on topic 3, “LEFT JOIN 的結果”. Its outcome appears in guide version 3, published on 29 November 2026 at 13:49:05 UTC (21:49:05 Taiwan time). Individual session start/end times and facilitator assistance were not recorded.

## U1 — Initial explanation and shared conclusion

U1 first explained that LEFT JOIN preserves every left-side row and fills unmatched right-side columns with NULL, marking the explanation with high confidence. A second note, entered under the Sean-2 alias, used medium confidence and a disagreement flag to add two qualifications: multiple right-side matches can duplicate a left row, and a WHERE condition can remove NULL-extended rows.

The saved topic identifies U1 as its owner and resolver. The conclusion addresses preservation of left rows, multiple matches, NULL extension and condition placement. The topic is agreed, and U1's label appears as the publisher of guide version 3. These records support the contribution, resolution and publication outcomes; they do not record elapsed time or download completion.

The use of two aliases by one participant also illustrates an important boundary. The contributor-name rule helps organize a review, but does not verify identities or prove that two people contributed. The participant count was established separately rather than inferred from the labels.

## U2 — Competing explanation

U2 added a medium-confidence note and flagged disagreement with the simplified account. The note challenged the idea that LEFT JOIN is merely “只是補 NULL”, pointing to multiple right-side matches and the effect of WHERE conditions.

This contribution remains visible alongside U1's notes, and the issues it raises are covered in the saved conclusion. It is substantive feedback on the study content. The record does not attribute resolution, publication or download actions to U2, nor does it contain a direct rating of the interface.

## Findings

The shared topic preserves competing explanations and an explicit resolution rather than replacing discussion with a single unqualified answer. At the same time, the notes and conclusion overgeneralize WHERE behavior. The [SQLite counterexample](evidence/content-check.json) demonstrates why an agreed status still requires careful reference checking.

These two individual trial records provide outside-user activity and content findings. They are not controlled baseline/tool comparisons and do not meet CP1's original four-external-participant comparison threshold. Completion times, clarification counts and direct usability feedback remain unmeasured. The two earlier demonstration topics are excluded from the participant count.
