# Cloudflare deployment

Live: https://study-alignment-board.iamsean2017.workers.dev

One Worker serves both parts on the same origin, so no CORS setup is needed:

- `app/index.html` (with `API_BASE=''`) as static assets, copied into `public/` by `build.mjs` on every deploy. Only this one file is published.
- `/api/*` from `deployment/backend/worker/index.js`, unchanged, with D1 bound as `DB`.

The account ID and database ID in `wrangler.jsonc` are identifiers, not secrets. Deploying requires a Cloudflare login that is a member of that account.

## Deploy

Requires Node 22.19 or newer. `npx wrangler` fetches the current Wrangler, and Wrangler 4.176.0 declares `node >=22.19.0`. Run every command from this directory; the build step uses relative paths.

```sh
cd deployment/cloudflare
npx wrangler login      # once, with the invited Cloudflare account
npx wrangler deploy     # copies app/index.html, then uploads the Worker and assets
```

When a new file appears in `deployment/backend/drizzle/`, apply it before deploying the Worker:

```sh
npx wrangler d1 migrations list study-alignment-board --remote
npx wrangler d1 migrations apply study-alignment-board --remote
```

Both existing migrations (`0000_study_board.sql`, `0001_board_parts.sql`) have already been applied.

## Check after deploying

```sh
curl -s https://study-alignment-board.iamsean2017.workers.dev/api/board
```

The response should include `room`, `members` and `events`. Then open the site in two browser profiles and run the two-person demo from the main README in a new group.

## Notes

- `deployment/pages/index.html` points at the older OpenAI Sites backend. Do not copy it here.
- On the Workers Free plan the account allows 100,000 requests per day. Every visible tab polls `/api/board` once a second, so several tabs left open all day can reach that limit.
