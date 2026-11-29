# Decisions Log

## 2026-09-21 — Initial code steward
**What:** C.W. Arvin Chiang (arvin611ch) is the initial code steward for the team.
**Why:** Arvin created and initialized the team's shared repository during the Week 3 setup.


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
