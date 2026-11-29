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
