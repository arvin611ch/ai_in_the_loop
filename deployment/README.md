# xiaoce.me deployment

Target: https://xiaoce.me/study-board/

`pages/index.html` is the frontend for the existing personal website repository `xiao-0001/xiao-0001.github.io`, published from main/root via GitHub Pages. Add it as `study-board/index.html`; leave the existing root index and CNAME unchanged. This shared repository tracks the deployed frontend source as well as the local Python prototype.

`backend/` is the equivalent deterministic API for the Sites Worker runtime with D1 persistence, which GitHub Pages cannot provide. The logical DB binding and exact provisioned Site ID are in `backend/.openai/hosting.json`. The managed backend source commit is `6d8ab71872a44edd908a50dd2576ddd275da0a7a`. Source is synchronized and packaged; production deployment and public URL verification are still pending. No credentials are included.

Checks:

```sh
cd deployment/backend
node --test tests/board.test.mjs
node scripts/build.mjs
```

Seven backend tests passed, including state transitions, two HTTP clients, competing writes and CORS. The existing 13 Python tests remain the local prototype verification. Real-user testing is still pending.

The hosted adaptation preserves CP1: human explanations, confidence and explicit disagreement, an assigned contributing owner, reviewed resolution and guide snapshots. It uses no in-product AI.
