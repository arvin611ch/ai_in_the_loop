# xiaoce.me deployment

Historical CP2 deployment: https://xiaoce.me/study-board/

Cloudflare deployment of the CP3 branch: https://study-alignment-board.iamsean2017.workers.dev. See [cloudflare/README.md](cloudflare/README.md) to redeploy it.

The CP3 branch adds room-aware API routes. Apply the [room storage migration](backend/README.md#migration-order) before deploying the Worker, check the room, members and events fields on /api/board, then publish the generated Pages file. Test with a new group before sharing its invitation. The verification notes below describe CP2.

`pages/index.html` is the frontend for the existing personal website repository `xiao-0001/xiao-0001.github.io`, published from main/root via GitHub Pages. Add it as `study-board/index.html`; leave the existing root index and CNAME unchanged. This shared repository tracks the deployed frontend source as well as the local Python prototype.

`backend/` is the equivalent deterministic API for the Sites Worker runtime with D1 persistence, which GitHub Pages cannot provide. The logical DB binding and exact provisioned Site ID are in `backend/.openai/hosting.json`. The managed backend source commit is `6d8ab71872a44edd908a50dd2576ddd275da0a7a`. Production deployment succeeded and both the personal-domain page and API have been checked. No credentials are included.

Checks:

```sh
cd deployment/backend
node --test tests/board.test.mjs
node scripts/build.mjs
```

Seven backend tests passed, including state transitions, two HTTP clients, competing writes and CORS. The existing 13 Python tests remain the local prototype verification. Real-user testing is still pending.

The hosted adaptation preserves CP1: human explanations, confidence and explicit disagreement, an assigned contributing owner, reviewed resolution and guide snapshots. It uses no in-product AI.

## Verified deployment — 2026-11-29

- Frontend: https://xiaoce.me/study-board/; personal-site commit `4f7ef6fac1e7e73618b38cc344b141183ccdbc92`; GitHub Pages build reported `built`.
- Backend: https://study-alignment-board-xiaoce.xiao-ce.chatgpt.site; saved version `appgprj_6b0be247f2d481918ff689f2e5fffc29~appgver_68e3499ebc2c819195668b15c170d5a9`; deployment `appgdep_6b0be4f80a58819182de3681f3d456ae` reported `succeeded`.
- Live GET returned HTTP 200 with `Access-Control-Allow-Origin: https://xiaoce.me`; OPTIONS returned 204 and permitted POST with Content-Type.
- Live write walkthrough: created an explicitly labeled demo topic, added notes from “示範 A” and “示範 B”, flagged disagreement, assigned the owner, recorded the resolution, and published guide version 1. Topic 1 reached `agreed` and the guide persisted in D1.
- The sample is clearly marked as deployment demonstration data, not a user-testing session. No real participant findings are claimed.
- One transient DNS failure occurred during verification; retry completed successfully.
- Browser visual/interaction testing was not performed in this environment. API checks and JavaScript syntax checks do not substitute for it.

The shared classroom board currently includes that small demonstration. All visitors can see and contribute to the same board; use non-sensitive notes.


## Interface update

The frontend now uses expandable topic rows, local status filters, a desktop progress sidebar and compact guide history. Tap a topic to read notes; open “新增筆記與整理結論” to contribute or record a resolution. The update changes presentation and view filtering without changing the deployed backend or stored notes. Source is mirrored in app/index.html, deployment/pages/index.html and the personal-site study-board/index.html; only the API base differs for local use. Edit `app/index.html` only, then run `python deployment/sync_pages.py` to regenerate `deployment/pages/index.html`; `tests/test_pages_sync.py` fails if the two copies drift apart.
