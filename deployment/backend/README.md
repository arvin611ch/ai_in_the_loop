# Study Alignment Board hosted API

Shared D1-backed API for https://xiaoce.me/study-board/. The product and UI follow Group 15's CP1 Study Alignment Board. This Worker adapts the existing Python API to a serverless runtime; local Python remains available in the course repository.

`node --test tests/*.test.mjs` verifies state rules, validation, publication snapshots, CORS and competing writes. `node scripts/build.mjs` produces the Sites Worker artifact. Sites applies the schema migration in `drizzle/` and binds D1 as `DB`.

Row 1 is the shared demo. Each additional group has a separate board header identified by its invitation code. Names are self-reported, not authenticated; use non-sensitive example notes. Data is stored in D1, not a browser-only mock. Writes use compare-and-swap revisions so competing requests cannot silently overwrite state. Each topic also checks its own version, preserving the Python prototype's stale-edit rejection.

No runtime AI or paid model APIs. No credentials in the frontend. CORS permits the user's personal-domain and GitHub Pages origins. Classroom limits bound topics, notes, publications and total board size.

## Migration order

Back up the database and test a restore before deploying. Apply `drizzle/0000_study_board.sql` only on a fresh installation. Apply `drizzle/0001_board_parts.sql` on both new installations and existing CP2 databases before updating the Worker. The new Worker can read legacy rows. Check an existing room and create a disposable trial room. Verify that a changed guide publishes once and an unchanged guide returns the same ID. Then publish the Pages copy.

The Worker keeps JSON inline up to 1,400,000 bytes. Larger rooms store a manifest and ordered chunks in one revision-guarded batch. The cap is 12,000,000 serialized bytes per group. Mutations still rewrite the state. Conditional reads fetch the revision first. For full reads, a warm Worker can reuse the most recent inline response only after matching the room, revision and full stored JSON.

An older Worker cannot read split rooms. Keep the new reader in place or restore a compatible backup after reconciling later edits. Do not drop the parts table while any manifests exist. The local SQLite adapter verifies SQL behavior and fault handling. Test actual D1 and Worker resource limits in staging before release.
