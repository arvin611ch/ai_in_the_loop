# Decisions Log

## 2026-09-21 — Initial code steward
**What:** C.W. Arvin Chiang (arvin611ch) is the initial code steward for the team.
**Why:** Arvin created and initialized the team's shared repository during the Week 3 setup.

## 2026-11-24 — Adopt the course PR template (Week 12)
**What:** Replace `.github/PULL_REQUEST_TEMPLATE.md` with the Week 12 course template at `.github/pull_request_template.md`, keeping our Decision block at the end.
**Why:** Our old template only asked what the PR does and whether a decision was made. Across PRs #1–#5 every PR was AI-assisted, but none said what the author changed after the AI or how the change was checked. None of the six approvals said anything about the change itself. Their texts were "ok" three times, two empty ones and one "look great!". The new template asks for both.
**Alternative rejected:** Keeping both files. GitHub picks one template, and two files with names that differ only in case is confusing.
**Led by:** C.W. Arvin Chiang

## 2026-11-24 — Make three AI usage rules checkable from a PR; approve Claude Code (Week 12)
**What:** Rewrite rules 1.1 (approved tools), 2.1 (AI assistance in every PR) and 3.1 (an approval explains the change) in `AI_USAGE_GUIDELINES.md`, and add Claude Code to the approved tools.
**Why:** In PRs #1–#5, three PRs used Claude Code while the guidelines named only Codex. No PR said what the author changed after the AI, and none of the six approvals said anything about the change. The Week 3 wording could not be checked from a PR.
**Alternative rejected:** Keep the Week 3 wording and remind each other in LINE.
**Led by:** C.W. Arvin Chiang


## 2026-11-29 — CP2 implementation proposals (not a historical team decision)

**Context:** The user requested continuation of CP2. The local checkout contains CP1 documents but no application. Remote PR #5 adds discovery interviews; PRs #6 and #7 are still open at the evidence audit.

**Implemented proposal:** A standard-library Python HTTP server, shared SQLite database, polling browser UI, explicit disagreement and owner resolution, and immutable published snapshots. Require two distinct named note contributors per topic and a contributing assigned owner before resolution. New notes reopen review. Version checks reject stale modifications.

**Reasoning:** Keep setup reproducible without external services, preserve the CP1 human review boundary, and make the missing-coverage/disagreement workflow executable. The discovery interviews in CP1 inform these choices; no prototype-test findings exist yet.

**Alternatives/tradeoffs:** Browser-only local storage does not share state between devices. Managed backends introduce setup dependencies. Automatic AI merging could conceal disagreement and departs from CP1. Requiring two contributors adds overhead; the strict publication gate and polling behavior need real-user testing.

**Proposed by:** AI-assisted working session requested by 蕭群恩; this does not designate a code steward or claim a four-person agreement. **Human decision lead / steward / adoption:** pending team review. **PR:** not opened in this session. Code and evidence are on local branch `xiao/cp2-prototype`.

**Checks:** `python3 -m unittest discover -s tests -v`; full result in `cp2/evidence/automated-tests.txt`. Initial full run found SQLite connection resource warnings; connections now close through a context manager. Human browser validation pending.

**Collaboration gaps:** This entry is not a walking-skeleton worksheet, merge-day record or steward handoff. Earlier decisions must be added from real records with original dates and PR links; they cannot be reconstructed as if logged contemporaneously.


## 2026-11-29 — Personal-domain hosting adaptation (implementation proposal)

**Trigger:** The user requested publishing the same CP1/CP2 board under their own xiaoce.me domain, and keeping progress in the shared repository. The personal website repo is xiao-0001/xiao-0001.github.io; GitHub Pages publishes main/root with CNAME xiaoce.me.

**Implemented proposal:** Preserve the existing Python local prototype; add the equivalent Worker API with D1 storage plus a frontend export in deployment/. GitHub Pages serves /study-board/; the API supplies durable shared state. The personal website home page and root domain stay intact.

**Reason / alternative:** Pages cannot execute the Python service. A separate shared serverless API preserves two-person use instead of changing the board to browser-only local storage. Worker writes use compare-and-swap revisions; the frontend API contract and human review workflow remain the same.

**Proposed by:** AI-assisted implementation at the user's request; team adoption and human review remain pending. Seven hosted backend tests passed. Deployment source and manifest are tracked under deployment/. No historical team session or steward approval is asserted.


### Hosting completion record — 2026-11-29

The requested personal-domain deployment is live at https://xiaoce.me/study-board/. Frontend commit 4f7ef6f was published by the existing personal-site Pages deployment. The backend version built from 6d8ab71 deployed successfully; exact Site/version/deployment IDs and checks are recorded in deployment/README.md. Live CORS and the two-demo-contributor workflow through publication passed. This is implementation evidence, not human user-test or team approval evidence.


## 2026-11-29 — Reading-focused interface revision

**Trigger:** The user described the existing visual design as “太ai” and asked for a redesign.

**Implemented:** Replace the large green introduction, rounded cards and pill labels with a compact header, white background, fine rules, a topic list and a desktop progress sidebar. Topics expand to show contributions and review forms. Add local view filters for pending, disputed and agreed topics; show confidence in Chinese. Published guides are compact rows with expandable text.

**Reason:** Put the shared notes and review work first, using a quieter document-like visual hierarchy. The user's design feedback shaped the change; no outside-team usability findings are claimed. The responsive sidebar is omitted on phones, while progress counts remain next to the topic heading.

**Scope:** Frontend presentation and view filtering; the shared API, stored content, two-contributor rule and publication gate are unchanged. Local Python and deployed frontend are synchronized. Human visual/usability review is still pending; JavaScript syntax and source consistency were checked.

**Implementation:** AI-assisted at the user's request. Team steward review and merge remain pending.


### CP2 PR preparation and technical review

Synchronized the CP2 branch with main after PR #7 merged, preserving the Week 12 decisions and guidelines. Technical review found that the submission packager still referenced the old uppercase PR-template filename; changed it to the current lowercase path so packaging works on case-sensitive filesystems. Refreshed the ZIP and reran checks. A pull request is being opened under the user's explicit instruction; human steward approval is not asserted.


### PR #11 review follow-up

The external review found a Windows locale crash and supplied PR #12 against this branch. That PR was inspected and its 13-test suite passed in a separate macOS/Python 3.14.7 checkout with default-encoding warnings enabled; the reviewer's Windows 3.13.11 result is separately attributed to them. PR #12 remains for human approval/integration rather than an AI-authored approval.

The generated CP2 ZIP is now untracked and remains ignored; rebuild it locally for E3 instead of keeping a stale committed artifact. Python now rejects boolean and other non-integer topic IDs before binding SQLite, with a regression test covering all three topic-edit actions. Frontend generation remains a nonblocking follow-up. These are implementation changes, not a human steward approval.

## 2026-12-20 — Second steward rotation for the CP3 deadline

簡惟捷 proposed the shorter rotation in LINE and reported the team's agreement on December 20. The November 29 schedule put three second turns after the December 24 deadline. The four daily shifts below replace only the second round. The order and alternate reviewers stay the same. Dates use Taipei time (UTC+8).

| Date | Code steward | Alternate for the steward's own PRs |
|---|---|---|
| 2026-12-21 | C.W. Arvin Chiang (`arvin611ch`) | 蕭群恩 |
| 2026-12-22 | 蕭群恩 (`xiao-0001`) | 王祥麟 |
| 2026-12-23 | 王祥麟 (`Sean-Fang178`) | 簡惟捷 |
| 2026-12-24 | 簡惟捷 (`Jackson8787`) | C.W. Arvin Chiang |

At each change of shift, the outgoing steward lists open PRs in LINE. The incoming steward acknowledges the handover and uses the November 29 template in this log to record the date, both stewards, open PRs and acknowledgment. Link actual reviews, merge decisions or version checks as they happen. The table records assignments only.

## 2026-11-29 — Code steward rotation (proposal, needs team approval on this PR)
**What:** The code steward rotates weekly. Each steward is responsible for the 24-hour review fallback and for the final merge call under `AI_USAGE_GUIDELINES.md` §3.

| Period | Code steward |
|---|---|
| 2026-09-21 – 2026-11-29 | C.W. Arvin Chiang (`arvin611ch`), initial steward |
| 2026-11-30 – 2026-12-06 | 蕭群恩 (`xiao-0001`) |
| 2026-12-07 – 2026-12-13 | 王祥麟 (`Sean-Fang178`) |
| 2026-12-14 – 2026-12-20 | 簡惟捷 (`Jackson8787`, identified 2026-12-19) |
| 2026-12-21 – CP3 | C.W. Arvin Chiang (`arvin611ch`) |

**Handover:** On the first day of each period the outgoing steward posts the open PRs in the LINE group, and the incoming steward replies to confirm. A swap between two members is allowed; record it here as a new entry.
**Why:** Issue #10. Only the initial steward was ever recorded, while PRs #2, #3 and #5 were merged by other members with no recorded steward change. CP1 §1 says that everyone serves as steward, and CP2 asks for each of us to be named here at least once. Arvin goes last because he has already served.
**Note:** This entry was written on the CP2 due date. It does not claim that any rotation happened before 2026-11-29.
**Alternative rejected:** Rotating by checkpoint. With three checkpoints and four people, one member would never serve.
**Led by:** 王祥麟 (proposal). The order takes effect only once the other three members approve this PR.

## 2026-11-29 — Steward rotation: second round, handover record and alternate reviewer
**What:** Amends the rotation entry above in response to the review on PR #13.

| Period | Code steward | Alternate (reviews the steward's own PRs) |
|---|---|---|
| 2026-11-30 – 2026-12-06 | 蕭群恩 (`xiao-0001`) | 王祥麟 |
| 2026-12-07 – 2026-12-13 | 王祥麟 (`Sean-Fang178`) | 簡惟捷 |
| 2026-12-14 – 2026-12-20 | 簡惟捷 (`Jackson8787`, identified 2026-12-19) | C.W. Arvin Chiang |
| 2026-12-21 – 2026-12-27 | C.W. Arvin Chiang (`arvin611ch`) | 蕭群恩 |
| 2026-12-28 – 2027-01-03 | 蕭群恩 | 王祥麟 |
| 2027-01-04 – 2027-01-10 | 王祥麟 | 簡惟捷 |
| 2027-01-11 – 2027-01-17 | 簡惟捷 (`Jackson8787`) | C.W. Arvin Chiang |

**Handover record:** At each handover the incoming steward adds a dated entry here, using the template below. The outgoing steward's LINE post is no longer the only record.

```
## YYYY-MM-DD — Steward handover: <outgoing> → <incoming>
**Open PRs:** #n, #m (or "none")
**Acknowledged by incoming steward:** yes, YYYY-MM-DD
```

**Why:** CP1 §1 says everyone serves as steward at least twice, and the first table gave three of us only one turn. With a second round, everyone serves twice by 2027-01-17. Arvin's initial term (2026-09-21 – 2026-11-29) counts as his first turn. If CP3 falls before 2027-01-17, the team shortens the remaining periods in a new entry instead of dropping anyone's turn. The alternate column closes the review gap when the steward opens a PR.
**Alternative rejected:** Amending the charter down to one turn each. That would quietly weaken a CP1 commitment.
**Led by:** 王祥麟 (proposal). Takes effect once another member approves this PR.

## 2026-12-19 — 簡惟捷’s first steward rotation and review decisions

簡惟捷 uses [`Jackson8787`](https://github.com/Jackson8787). The November schedule now shows this account to resolve the attribution gap identified in CP2. [PR #21](https://github.com/arvin611ch/ai_in_the_loop/pull/21) and [PR #22](https://github.com/arvin611ch/ai_in_the_loop/pull/22) show work under this account as an author.

This first term covered December 14–20. Times are in Taipei (UTC+8). The December 21 update reconciles the end of the shift with GitHub reviews, commits and the incoming steward’s record.

| Date and time | Evidence | Outcome and reason |
|---|---|---|
| Dec 18 15:10 | [#19](https://github.com/arvin611ch/ai_in_the_loop/pull/19) | Merged the Cloudflare deployment setup into `jackson/cp3-study-workspace`. No formal approval recorded. |
| Dec 19 23:13 | [#23 approval](https://github.com/arvin611ch/ai_in_the_loop/pull/23#pullrequestreview-6424424353) | Tested the topic, note and guide limits. The rejected note retained its draft. Consistent Chinese messages were a follow-up suggestion. Merged into `jackson/cp3-board-navigation` at 23:14. |
| Dec 19 23:25 | [#24 change request](https://github.com/arvin611ch/ai_in_the_loop/pull/24#pullrequestreview-6424493468) | A one-digit source edit was hard to spot and a Markdown subheading lost its parent topic. Requested text highlighting and preservation of topic context. |
| Dec 19 23:30 | [#26](https://github.com/arvin611ch/ai_in_the_loop/pull/26) | Merged automated Python and Worker checks into `jackson/cp3-study-workspace`. No formal approval recorded. |
| Dec 19 23:33 | [#27 approval](https://github.com/arvin611ch/ai_in_the_loop/pull/27#pullrequestreview-6424548824) | Compared both versions. The Worker avoids redundant room creation attempts and preserves the original member list. Suggested a concurrent first-open test. Merged into `jackson/cp3-study-workspace` at 23:33. |
| Dec 20 04:26 | [#24 approval](https://github.com/arvin611ch/ai_in_the_loop/pull/24#pullrequestreview-6426179578) | Retested [fbf4b8c](https://github.com/arvin611ch/ai_in_the_loop/pull/24/commits/fbf4b8c7f2ce2fe2073c998f825dbb3a346bf298). Yellow highlighting identified the changed text and the retained topic headings showed which section changed. Approved both fixes. The PR remained open. |
| Dec 20 16:46 | [#30 conflict resolution](https://github.com/arvin611ch/ai_in_the_loop/commit/975345b0238669a5d2e36bf4e2827410f2cc5d78) | Kept the Cloudflare link and CP3 setup instructions together after #20 reached main. |
| Dec 20 16:47 | [#31 rotation proposal](https://github.com/arvin611ch/ai_in_the_loop/pull/31) | Opened the agreed daily rotation for December 21–24 so each member could serve again before the deadline. |

GitHub records three approvals, one change request and four development-branch merges. The two merges without a recorded approval leave a gap under [review rule 3.1](AI_USAGE_GUIDELINES.md). Codex assisted with local test setups, English review wording and this log. The reviewer decided whether to approve or request changes.

The changes from #23 reached main through [7bbcbb3](https://github.com/arvin611ch/ai_in_the_loop/commit/7bbcbb3e37134b0a7c192702afd60318683e38be). Xiao merged #25 and #20 on December 20. Neither merge is included in the four above.

**Shift close (updated December 21).** The eight open PRs at the end of December 20 were #24, #28, #29, #30, #31, #32, #33 and #34. Incoming steward C.W. Arvin Chiang recorded acknowledgment in [#35](https://github.com/arvin611ch/ai_in_the_loop/pull/35) and merged #30 and #31 on December 21. Those actions belong to his shift. This entry does not verify a LINE post or count Jackson’s scheduled December 24 turn as completed.

## 2026-11-29 — Show what each topic still needs before the guide can be published
**What:** The server returns a `next_step` for every topic, the first unmet requirement in the order the board checks it: add notes, a second contributor, assign an owner, the owner adds a note, the owner confirms. Each open topic shows its next step, and the guide section lists every topic that blocks publishing, with a link that opens it. Python and the Worker compute the same codes, and both have a test for the order.
**Why:** Before this change a blocked board showed only one general sentence under a greyed-out button. `cp2/DESIGN_RATIONALE.md` lists the strict publication gate as a risk ("may frustrate users"), and `cp2/USER_TEST_PROTOCOL.md` asks us to test whether the owner gate is discoverable. One case was especially hidden. If the owner had written no note, "確認結論" failed with an error, and the board never said why.
**Alternative rejected:** Computing the step only in the browser. The rule already lives in two backends, so a third copy in JavaScript could drift from them. The page only translates the codes, and a test checks that it has text for every code.
**Led by:** 江晟維 (arvin611ch). Claude Code suggested the feature in a CP2 session, and 江晟維 chose to build it. PR: arvin/publish-blockers.

## 2026-11-29 — A resolution must name the source it was checked against
**What:** Confirming a resolution now needs a separate 參考依據 (source) field, 1–500 characters, for example a slide page or a query that was run. The source is shown under the resolution and printed as `Source:` in every published guide. A new note clears it together with the resolution. Python adds the column to boards created before this change. The Worker treats a missing source in stored data as "(not recorded)". Both backends reject a blank source, and both have tests.
**Why:** In CP1 both people we talked to settled disagreements against something outside the chat, 盧同學 against the slides and 林同學 by running the query. Until now the board only asked for that in a placeholder ("記下核對後的結論與參考依據"), so an owner could confirm "agreed" with nothing to check. `cp2/DESIGN_RATIONALE.md` already named a dedicated source field as the next candidate improvement.
**Alternative rejected:** Making the source optional. Then the field is easy to skip, and the guide cannot tell a checked conclusion from an unchecked one. It is still free text, so the board cannot verify that the source is real. That remains a human check.
**Led by:** 江晟維 (arvin611ch). Claude Code suggested the feature in a CP2 session, and 江晟維 chose to build it. PR: arvin/resolution-source, stacked on arvin/publish-blockers.


## 2026-11-29 — CP2 evidence reconciliation

**Trigger:** The user requested checking newly saved board data and GitHub collaboration evidence, including Arvin's issues.

**Recorded evidence:** Preserve a read-only board snapshot, full PR/issue/review audit, current 15-test Python and 7-test Worker logs, plus two reproducible fresh-database HTTP workflows. Update CP2 reports to reflect merged #11/#12/#14 and the real planning/acceptance criteria in Arvin's #8–#10. Preserve historical snapshots rather than rewriting them as if captured later.

**Boundary:** Stored names are not verified participant identities. Technical scenarios, synthetic examples and teammate fresh-clone checks do not substitute for two outside-team user studies or four-member team sessions. One substantive APPROVED review on #11 is now documented; generic approvals and AI-assisted COMMENT reviews are not counted toward the substantive steward-approval requirement.

**Content finding:** A stored LEFT JOIN explanation needs qualification for non-null-rejecting WHERE predicates. A SQLite counterexample was recorded without modifying live notes. The tool does not validate subject-matter correctness.

**Packaging:** Include CP1 files so referenced context links also work in the submission ZIP; keep the generated ZIP ignored/untracked and rebuild immediately before submission. This entry records technical preparation, not human steward approval.


## 2026-11-29 — Confirmed participant and team-session records

**Additional evidence:** The project owner confirmed that the board labels Sean/Sean-2 refer to one real external participant and Musk to a second real external participant. Four-member project discussions took place on 21/22 November, and all four participated in merge day on 29 November. The exact confirmation is retained in cp2/evidence/member-confirmations.md.

**Documentation:** cp2/USER_TRIAL_RECORDS.md maps the individuals to their saved contributions without counting aliases as people. cp2/TEAM_SESSIONS.md combines the reported attendance/dates with the GitHub integration sequence, checks and known limitations. The record is retrospective; unlogged session timings, verbatim agendas and coding roles are not invented.

**Integration:** Synchronized main's merged #15 into #16. Both the rotation amendment and CP2 evidence entries were retained in DECISIONS.md when resolving the append conflict, addressing Arvin's review comment. This is a factual documentation/integration record, not a claim that all per-person code/review minimums have been met.


### Discussion roles and worksheet clarification

The owner confirmed Xiao's implementation responsibility, Arvin/Sean's review responsibility and 簡惟捷's design responsibility, and clarified that the meetings were discussions. cp2/WALKING_SKELETON_WORKSHEET.md records these roles, the minimal shared task, GitHub workflow questions, a later actual decision-log conflict, and lessons drawn from the repository follow-through. It does not relabel the discussions as a synchronous four-person coding exercise or invent meeting dialogue.


## 2026-11-29 — Merge-day record and outcome

**Goal:** Integrate a runnable shared board and its fixes into main. Four-member participation in the discussion is owner-confirmed; the following sequence is reconstructed from GitHub rather than asserted as a pre-session plan.

**Recorded order/outcome:** #7/#6 process updates, #12/#14 prototype fixes, #11 implementation and #13 rotation are merged; #15's rotation amendment is also merged. #16 contains the refreshed evidence/worksheets. #17 then #18 are pending feature integrations. The DECISIONS.md append conflicts were resolved in the pending branches while retaining the independent entries.

**Done condition:** All intended PRs merged or explicitly closed, then a fresh main checkout runs the README task and tests. Main's existing product passes 15 Python/7 Worker tests plus the two HTTP scenarios; candidate #17 passed 17/8 and stacked #18 passed 20/10 separately. The all-open-PR cleanup and feature deployment remain unfinished at this record.

**Reflection/follow-up:** Link acceptance criteria to issues and tested revisions to PRs, verify cross-platform setup, and preserve each decision when resolving append conflicts. The guide's canonical worksheet files are docs/walking_skeleton.md and docs/merge_day.md. Their retrospective nature, discussion-only clarification and unrecorded live steps remain explicit.

## 2026-12-14 — CP3 workspace proposal, pending team review

The CP2 interface dropped drafts when another participant submitted first. Reassigning an agreed topic also left publication enabled. This branch restores drafts per tab, group, writer and form, rejects stale writes, and requires new confirmation after a changed owner, title or note. Published guides keep the original review.

For separate study trials, this branch groups records by room and retains the original board as room 1. The interface uses a shared list with a personal task view and an activity export. A nickname is a self-reported label. Anyone with a room link can reuse a name. The team still needs to review that limitation before using the tool with participants.

The branch retains the existing Python and Worker entry points. Run the same two-tab scenario on both because local SQL and hosted JSON storage can drift. The changes are AI-assisted proposals. Team adoption, human review, deployment and measured user outcomes remain unconfirmed.

## 2026-12-14 — Long-note changes proposed after the local benchmark

The original Worker rejected the second note on topic 88 in the 100-topic trial. The Chinese trial filled the room on the sixth identical guide submission. The proposed implementation splits large boards into ordered rows under a guarded batch, coalesces repeat publications and exposes a storage estimate. A failed batch must preserve the previous board. The full-state write cost and live D1 behavior still need staging checks.

In a 390 by 844 viewport, the Chinese test placed the input form 15,739 pixels below the start of the panel. Short previews and an editor shortcut put writing within reach at the top. The visible tab checks the room revision every second. Tests compare the same synthetic workloads, including both repeated and changed publications. Real participant outcomes and human approval remain open.

## 2026-12-14 — Rehearsal room and tab identity, pending team review

The CP3 development branch needs a repeatable classroom walkthrough without carrying sample actions into participant trials. The opt-in demo flag creates a fresh room through the board API rather than populating the default room on every launch. A new independent tab starts without a member name. Reusing a known nickname prompts for confirmation. This reduces accidental name reuse during the demo, but does not authenticate participants.

## 2026-12-15 — Cloudflare hosting for the CP3 branch, pending team review

The CP3 branch needs a public deployment that any team member can update. The existing Worker already targets the Workers runtime with D1, so it now runs unchanged on Cloudflare. A single Worker serves `app/index.html` as static assets and the API on the same origin. That removes the CORS allowlist and the separate Pages copy from this path. The configuration lives in `deployment/cloudflare/`. Members invited to the Cloudflare account can deploy with `npx wrangler deploy`.

Alternative rejected for now: Workers Builds deploys automatically on push, but it needs the Cloudflare GitHub app installed on this repository. The 100,000 daily request limit on the free plan and the one-second polling interval still need checking before a larger trial.

## 2026-12-19 — Proposed CP3 guide comparison

The two-person demo asks readers to compare the second guide with the first. Show changed sections from adjacent published Markdown snapshots on demand. Matching text cancels out one occurrence at a time, so reordering leaves no changes and removing one duplicate remains visible. Stored guides have no stable topic IDs. The comparison therefore shows removed and added sections without guessing which topic was renamed. Topic boundaries follow the published source and reviewer lines. When a title is unique in both versions, the comparison highlights the changed span. Team review is pending.

## 2026-12-20 — The published guide names who flagged a disagreement
**What:** When a confirmed topic still has notes marked 有不同意見, its section in the published guide gets a `Disagreement flagged by:` line right under the conclusion, with the names of those members, once each, in note order. `Reviewed by:` stays the last line of a topic, because the guide comparison in PR #24 splits topics there. The topic page tells the owner the same thing before and after confirming. Both backends build the guide in one function each (`guide_text` in `app/server.py`, `guideText` in the Worker), and `tests/fixtures/guide-golden.json` makes both test suites publish the same text. The page no longer rebuilds the guide to decide whether the publish button is needed. It reads a new `guide_current` value from the server.
**Why:** The Week 15 ethics review (2026-12-17) ran the case where the owner confirms their own answer over a teammate's objection. The guide was identical, character for character, to the guide of a group that agreed. This happened in 4 of 4 tries, on `main` and on the CP3 branch. A classmate who only gets the download saw a source and "Reviewed by" and had no reason to check. `EVALUATION_PLAN.md` rejects AI summaries because one "could hide a factual disagreement", and our own guide did that without AI.
**Alternatives rejected:** Blocking confirmation while any note is flagged. That turns review into a unanimous vote, which the README says it is not, and one member could hold a topic open. Printing the objecting notes in full. A note can be 8,000 characters, and a name is enough for the reader to ask. Clearing the flags on confirmation. That would erase the only record of who objected.
**Limits:** The line reflects the checkbox. A member who was overruled without ticking it is not named. A flag stays until its writer edits the note, and that edit reopens the topic for the owner.
**Led by:** 江晟維 (arvin611ch). The finding is from his Week 15 lab. Claude Code chose this fix and wrote it when he asked it to complete his CP3 work. PR: arvin/guide-open-objections.

## 2026-12-21 — Steward handover: 簡惟捷 → C.W. Arvin Chiang
**Open PRs:** #24, #28, #29, #30, #31, #32, #33, #34
**Acknowledged by incoming steward:** yes, 2026-12-21

**Steward actions on 2026-12-21** (Taipei time):
- 01:10. Version check. The live board at https://study-alignment-board.iamsean2017.workers.dev/ served a 66,387-byte page that matches no commit on `main`. It includes the guide comparison from #24 and the room export from #29.
- 01:20. Reviewed and approved #30 ([review](https://github.com/arvin611ch/ai_in_the_loop/pull/30#pullrequestreview-6431494900)), then merged it as 5e822bd.
- 01:21. Merged #31 as f227c15. It was approved on 2026-12-20 ([review](https://github.com/arvin611ch/ai_in_the_loop/pull/31#pullrequestreview-6430623310)).
- #29 stays open. It is a draft, its base is a branch that #20 already merged, and the requested test is missing ([steward note](https://github.com/arvin611ch/ai_in_the_loop/pull/29#issuecomment-7891125222)).
- Open after these actions: #24, #28, #29, #32, #33, #34.

**Added 2026-12-23 after xiao-0001's review** ([author's review](https://github.com/arvin611ch/ai_in_the_loop/pull/35#pullrequestreview-6476323131)):
- Merge decision. Arvin decided to merge #30 and #31 and gave the instruction in a Claude Code session at about 01:20 on 2026-12-21. The instruction is quoted in `prompt_logs/2026-12-21-arvin-steward-handover.md`. Claude Code then posted his approval of #30 and carried out both merges under his account. `AI_USAGE_GUIDELINES.md` §1 says the team does not use Codex or Claude Code to approve a pull request or to merge code. Both actions departed from that rule.
- Presentation build. This note was written on 2026-12-23 and is not part of the 01:10 check above. The 10:10 presentation on 2026-12-21 cannot be tied to a commit, and it is not yet settled which deployment the live board served. Sean's handover record in [#39](https://github.com/arvin611ch/ai_in_the_loop/pull/39) shows Cloudflare version `9f7c2e7c`, created 2026-12-21 03:57, as the latest deployment on 2026-12-23. That record does not say which time zone the timestamp is in. If it is Taipei time, the live board served `9f7c2e7c` during the presentation. If it is UTC, it is 11:57 Taipei time, after the presentation, and then no deployment can be tied to the presentation. Two records on GitHub fit Taipei time. Commit 828dabb on #36 is stamped 03:58:59 +08:00, and #36 was opened at 03:59 Taipei time with a description that already mentions the interim Cloudflare demo. Neither settles it. Someone on the Cloudflare account has to check whether the timestamp in `npx wrangler deployments list` ends in `Z`. Arvin is not on that account and did not run `wrangler`.

**AI assistance:** Claude Code ran the checks, wrote the review and the comments, and carried out the two merges on Arvin's machine at his direction. Each review and comment says so. Claude Code also wrote the 2026-12-23 addition from Arvin's author's review.

## 2026-12-23 — Steward handover: 蕭群恩 → 王祥麟
**Open PRs:** #24, #29, #32, #33, #34, #35, #36, #37, #38 (at acknowledgment, about 16:00)
**Acknowledged by incoming steward:** yes, 2026-12-23

**Steward actions on 2026-12-23** (Taipei time):
- Version check. The live board served a 70,949-byte page that matches the `app/index.html` of no branch. The latest deployment in `npx wrangler deployments list` was version `9f7c2e7c`, created `2026-12-20T19:57:59.378Z`. The output ends in `Z`, so this is 2026-12-21 03:57 Taipei time. Its message is "CP3 interim demo: per-guide note and dispute snapshots, preserving comparison and export". No later deployment was listed, so `9f7c2e7c` was live during the 10:10 presentation on 2026-12-21.
- 16:24. Replied to Arvin's change request on my own #32 ([comment](https://github.com/arvin611ch/ai_in_the_loop/pull/32#issuecomment-7985369361)) and requested re-review from Arvin and from 簡惟捷 as the alternate reviewer.
- 16:24. #29 steward check ([note](https://github.com/arvin611ch/ai_in_the_loop/pull/29#issuecomment-7985375798)). This was a local test merge, not a merge on GitHub. I merged 70a09e5 onto `main` 27c699e in a temporary worktree, and 30 Python, 19 Worker and 2 room-export tests passed. 70a09e5 was not the head. Its export test did not put the invitation code into `events`. That part of review point 2 is only covered by the head, df7aaf7, which Arvin later approved. The PR stayed open because it was a draft and Arvin's change request was still in place.
- 16:24. #24 steward check ([note](https://github.com/arvin611ch/ai_in_the_loop/pull/24#issuecomment-7985383686)). This was also a local test merge: af73391 onto `main` 27c699e, with 30 Python, 19 Worker and 4 comparison tests passing. The base is now `main`. The PR stays open because it is a draft, its author checklist and Risks text are pending, and Arvin's change request is still in place.
- 17:24. #32 was merged on GitHub as d443940, on Arvin's approval of 2097905 ([review](https://github.com/arvin611ch/ai_in_the_loop/pull/32)). CI passed.
- 17:38. #29 was merged on GitHub as 0c3c51b, on Arvin's approval of df7aaf7. CI passed. The author's own read was still pending in the PR description. The steward decided to merge anyway so the CP3 demo could name a commit on `main`, and asked xiao to complete those lines ([comment](https://github.com/arvin611ch/ai_in_the_loop/pull/29#issuecomment-7987565583)).
- Open after these actions: #24, #33, #34, #35, #36, #38, #39. xiao closed #37 at 17:24 in favour of this entry.

**Merge execution.** 王祥麟 made both merge decisions. Claude Code carried out both merges under his account. `AI_USAGE_GUIDELINES.md` §1 says the team does not use Codex or Claude Code to merge code. Both merges departed from that rule, as Arvin's did on 2026-12-21.

This entry does not verify the outgoing steward's LINE post.

**AI assistance:** Claude Code ran the checks, wrote the comments and this entry, and carried out the two merges on 王祥麟's machine at his direction. Each comment says so. The 2026-12-24 revision answers the review by 簡惟捷 and the comment by xiao-0001 on #39.

## 2026-12-07 — Steward turn: 王祥麟 (first term, 2026-12-07 – 2026-12-13)
**Open PRs:** none
**Acknowledged by incoming steward:** not recorded at the time

No pull request was open during this term, and no commit on any branch is dated between 2026-12-07 and 2026-12-13 (Taipei time). There was nothing to review or merge. This entry was written on 2026-12-24 from the GitHub record. It does not claim that a LINE handover took place.

## 2026-11-30 — Steward turn: 蕭群恩 (first term, 2026-11-30 – 2026-12-06)
**Open PRs:** [#16](https://github.com/arvin611ch/ai_in_the_loop/pull/16) at the start of the term
**Acknowledged by incoming steward:** not recorded at the time

[#16](https://github.com/arvin611ch/ai_in_the_loop/pull/16), the steward's own CP2 evidence update, was the only pull request open when the term began. C.W. Arvin Chiang [approved 2394b09](https://github.com/arvin611ch/ai_in_the_loop/pull/16#pullrequestreview-6103308876) on 2026-11-29. 王祥麟, the alternate for the steward's own PRs, merged it as [f676191](https://github.com/arvin611ch/ai_in_the_loop/commit/f676191) at 00:03 on 2026-11-30. Its final head was fbc843a. No other pull request was opened, and no other commit on any branch is dated between 2026-11-30 and 2026-12-06 (Taipei time). There was nothing else to review or merge. This entry was written on 2026-12-24 from the GitHub record. It does not claim that a LINE handover took place.

## 2026-12-21 — Keep the notes behind a published conclusion (pending team review)

Jackson8787 requested that readers be able to revisit the reasoning behind each guide without changing the four-step demo. The proposed guide keeps the conclusion visible and lets readers expand notes or just the flagged ones. The publication stores a copy so later edits cannot change an older version. Earlier publications lack that history, so the reader says so. This uses more storage and keeps past text accessible to room members. A live lookup would be cheaper but could show the wrong reasoning for an old conclusion. This builds on #33 and preserves its Markdown summary.

## 2026-12-24 — Steward handover: 王祥麟 → 簡惟捷

**Open PRs:** [#24](https://github.com/arvin611ch/ai_in_the_loop/pull/24), [#36](https://github.com/arvin611ch/ai_in_the_loop/pull/36), [#39](https://github.com/arvin611ch/ai_in_the_loop/pull/39) at noon, Taipei time.
**Acknowledged by incoming steward:** yes, 2026-12-24. 簡惟捷 announced the takeover in LINE at 12:00 and listed these three PRs. Sean’s [written handover](https://github.com/arvin611ch/ai_in_the_loop/pull/39) listed seven open PRs. Four (#33, #34, #35 and #38) merged before noon. 簡惟捷 recalls that around noon Sean told him the handover sheet was ready and asked him to review it.

**Second shift.** 簡惟捷 handled the two teammates’ PRs. Arvin served as alternate for #36, authored by 簡惟捷, under the December 20 rotation.

- 15:15. 簡惟捷 [approved Sean’s revision](https://github.com/arvin611ch/ai_in_the_loop/pull/39#pullrequestreview-6492613160) at 9acd426 after [requesting changes](https://github.com/arvin611ch/ai_in_the_loop/pull/39#pullrequestreview-6482090040). The revision separated local trial merges from GitHub merges and identified which export test covered invitation codes in activity events.
- 15:24. 簡惟捷 merged #24 (b5bed33) and #39 (16bc694). The guide comparison kept topic headings and highlighted edits. The earlier approvals on #24 covered fbf4b8c and af73391. Its final head was e2d2f5d.
- 15:26. 簡惟捷 requested Arvin’s review of #36 after integrating main at 60cae01. The integration kept #24’s comparison panel alongside the saved notes and flagged disagreements.
- 17:46–17:48. Arvin [approved 60cae01](https://github.com/arvin611ch/ai_in_the_loop/pull/36#pullrequestreview-6494317665) and merged #36 as [1e6e438](https://github.com/arvin611ch/ai_in_the_loop/commit/1e6e43838f6ea1dc512ceedc7e3ce17a882e9aaf). His review flagged the author checklist and a README omission. 簡惟捷 confirmed his read of 60cae01 after the merge and asked Codex to tick that item. The README now explains why editing a note can produce a new version with identical guide text.
- 18:53. A fresh clone of 1e6e438 served the demo locally. All 38 Python, 25 Worker and 8 other JavaScript tests passed, along with the Chrome collaboration checks. [CI on main](https://github.com/arvin611ch/ai_in_the_loop/actions/runs/51558990838) passed. This verifies the merged source. The December 21 presentation used a separate build.

**AI assistance:** OpenAI Codex ran the local checks and drafted the record and README clarification. The shift log was compiled the same evening from GitHub, the incoming steward’s LINE message and the test output.
