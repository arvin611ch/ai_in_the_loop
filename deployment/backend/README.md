# Study Alignment Board hosted API

Shared D1-backed API for https://xiaoce.me/study-board/. The product and UI follow Group 15's CP1 Study Alignment Board. This Worker adapts the existing Python API to a serverless runtime; local Python remains available in the course repository.

`node --test tests/*.test.mjs` verifies state rules, validation, publication snapshots, CORS and competing writes. `node scripts/build.mjs` produces the Sites Worker artifact. Sites applies the schema migration in `drizzle/` and binds D1 as `DB`.

One classroom board is shared by all visitors. Names are self-reported, not authenticated; use non-sensitive example notes. Data is stored in D1, not a browser-only mock. Writes use compare-and-swap revisions so competing requests cannot silently overwrite state. Each topic also checks its own version, preserving the Python prototype's stale-edit rejection.

No runtime AI or paid model APIs. No credentials in the frontend. CORS permits the user's personal-domain and GitHub Pages origins. Classroom limits bound topics, notes, publications and total board size.
