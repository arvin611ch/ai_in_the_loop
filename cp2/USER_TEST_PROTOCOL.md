# Real-user testing protocol and recording sheet

**Status: ready to run; no sessions claimed.** Recruit two groups outside the four project members, each with two or more people, at least four participants total. Explain that the prototype is being evaluated, participation is optional, notes use pseudonyms, and no grades/private chats are collected. Ask permission before recording or retaining screenshots.

Allow 5 minutes orientation, up to 12 minutes per condition and 5 minutes debrief. Use a fresh database for each board session. Both clients must connect to the same server. Provide the same neutral explanation of the objective in each condition, and log any facilitator help. A facilitator intervention ends “unassisted success”.

## Task materials

Set A: transactions, primary keys, INNER JOIN, LEFT JOIN. Set B: stacks, queues, binary search, hash collisions. Use sets only when participants know both topics, otherwise prepare equivalent topics with their instructor materials. Give each person two short draft explanations privately; include one low-confidence explanation, one contradictory pair (e.g. LEFT JOIN excludes/includes unmatched left rows), and leave one topic uncovered. The required outcome is a guide with each topic covered, disagreements checked against provided course references, and a named owner for remaining work.

Use normal chat plus a shared document for baseline. Use the board for the tool condition. For S1 run baseline A then board B; for S2 run board A then baseline B. Record actual assignments and any differences in familiarity. This small comparison cannot eliminate topic difficulty or order effects.

## What to observe

Start timing when materials are released. Stop on the group's declared completion or the time limit. Count a clarification when a participant asks who covers a topic, which explanation stands, or who resolves it; include spoken questions and tool comments. Record whether a guide was published, topic counts for uncovered/disputed/needs-review/low-confidence, and unresolved topics with no owner. Use the same “unresolved” definition in both conditions: no explicit agreed explanation, including all four non-agreed board states.

Do not suggest the disagreement flag or owner controls during the task. Note hesitation, missed state changes, retries, stale-update errors, incorrect approvals and any assistance.

Debrief: What was unclear? How did you find missing work? Did the agreed state match actual agreement? Would you keep using chat? Which extra step was least worthwhile?

## Copy this sheet for S1 and S2

- Session/date/location, facilitator:
- Participant pseudonyms, study-group context, prior familiarity, consent:
- Condition order, task sets, prototype revision:
- Baseline: start/end, duration, clarification count, unresolved count, unassigned unresolved count, completion/assistance:
- Board: start/end, duration, clarification count, unresolved count, unassigned unresolved count, completion/assistance:
- Timestamped observed events and anonymized quotes:
- Resulting guide paths / consented screenshot paths:
- Finding → supporting event → severity → proposed change:
- Team decision and linked PR (after discussion):
- Missing data and limitations:

After recording actual results, link both sheets from the design rationale and evaluation report. Do not fill sheets with simulated participants or estimated measurements.
