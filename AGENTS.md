# AGENTS.md

## What this is
Single npm package (npm + `package-lock.json`, Node 20+). React 18/Vite SPA in `src/` plus a separate Express API in `server.js`. There is no workspace or monorepo.

## Commands and ports
- `npm run dev` — Vite on **http://127.0.0.1:3001** (strict port). `npm run preview` uses the same port.
- `node server.js` — API on **127.0.0.1:4242**. Always run it in a second terminal; the frontend alone shows an empty catalog.
- `npm run build` — production build to `dist/`. This is the reliable verification step.
- `npm test` — smoke suite in `manual-test.js`, not unit tests. Requires both servers running and `TEST_ADMIN_USERNAME`/`TEST_ADMIN_PASSWORD` (env or `.env`) matching the server's `ADMIN_*`. It refuses non-loopback URLs and sends an `Origin` header that must match `CLIENT_URL`.
- `npm run lint` currently fails: the script exists but the repo has no ESLint config. Do not report lint as passing.
- `npm run testsprite:debug` only reruns an already-generated TestSprite run. The first generation must go through the TestSprite MCP in Cursor; see README.

## Local setup gotchas
- `server.js` throws at startup without `STRIPE_SECRET_KEY`, even locally.
- Admin login returns 503 unless `ADMIN_USERNAME`/`ADMIN_PASSWORD` are set on the server process.
- State-changing API routes require the browser `Origin` to equal `CLIENT_URL` exactly, and Stripe redirects use it too. Vite serves on 3001, but verify `CLIENT_URL` actually matches the origin you open; a stale local `.env` value (it has pointed at 5174) causes 403s and wrong redirects.
- The README/PRODUCT_SPEC mention port 3000; the actual Vite port is 3001. `testsprite_tests/standard_prd.json` still says 5173, but generated tests target 3001.
- Vite proxies `/api` and `/create-checkout-session` to `127.0.0.1:4242` in both dev and preview.

## Architecture and data flow
- The Express API is the catalog source of truth. Locally it persists to `products.json`; with `UPSTASH_REDIS_REST_URL`/`TOKEN` (or Vercel `KV_REST_API_*`) it uses Redis key `aura:products` and seeds it from `products.json` on first read.
- Shop, ProductDetail, and all admin pages fetch `/api/products`. `src/data/products.js` is a stale hardcoded duplicate still used only by `Category.jsx` and `CollectionDetail.jsx`, so admin edits do not appear there. Prefer API-backed data for new pages.
- Checkout builds line items from the server catalog and ignores browser prices. Currency is MAD; shipping is free at 500+ MAD, otherwise 15 MAD. Stripe redirect URLs come from `CLIENT_URL`.
- Admin auth is an 8-hour HttpOnly cookie (`aura_admin_session`, or `__Host-...` over HTTPS). There is no token in localStorage (`App.jsx` deletes `adminToken`); do not reintroduce Bearer/localStorage auth.
- Product mutations require same-origin + admin session. Images may be HTTPS URLs or raster data URLs. JSON bodies are capped at 4 MB and Vercel at 4.5 MB, so keep direct uploads under 2.5 MB.
- Production/Vercel refuses to start without Redis, an HTTPS `CLIENT_URL`, and an admin password of at least 16 bytes. `SHIPPING_ALLOWED_COUNTRIES` is comma-separated ISO alpha-2 (default `MA`).
- Keep the legacy redirects `/products -> /shop`, `/products/:id -> /product/:id`, `/login -> /admin/login`; TestSprite specs rely on them.

## Frontend conventions
- Entry: `src/main.jsx` -> `src/App.jsx` (routes, providers). Pages live in `src/pages`, shared UI in `src/components`, state in `src/context`, API helpers in `src/services`.
- Tailwind v3 with `darkMode: 'class'`; `App.jsx` forces the `dark` class and `theme=dark`, so the UI is effectively dark-only.
- Use the custom design tokens rather than default Tailwind scales: `primary-*`, `neutral-*`, `semantic-*`, `ink-*`, spacing `xs`–`xxxl`, plus custom shadows/animations in `tailwind.config.js`.
- CSP is duplicated in `index.html` (dev, allows Vite websockets) and `vercel.json` (prod). Any new external API/font/image origin must be added to both, or requests will be blocked.

## Deploy notes
- Vercel builds `api/index.js` as one function that exports the Express app in `server.js` (which only calls `listen` outside Vercel). `functions.includeFiles` keeps `products.json` in the bundle for the first Redis seed.
- `vercel.json` pins the Vite framework, rewrites `/api/*` and `/create-checkout-session` to `/api?__path=...`, then falls back to `/index.html`. `server.js` maps `__path` back to the real route because Vercel rewrites replace the request path.
- Production needs Upstash Redis (`KV_REST_API_URL` / `KV_REST_API_TOKEN`), an HTTPS `CLIENT_URL`, and an admin password of at least 16 bytes. Preview deployments use Vercel Authentication; test them with `vercel curl`.
- `.env`, `.env.local`, `.vercel/`, `.cursor/`, `.agents/`, TestSprite temp files and logs are gitignored.
