# Local Dev

- `npm install`, copy `.env.example` → `.env.local` (see [[Secrets and Env]]).
- `npm run dev` (Next on :3000), `npm run dev:php` (PHP built-in server on :8000, hard-coded Windows PHP path), `npm run dev:all` for both.
- Set `PAYMENT_API_BASE=http://localhost:8000/payment` for the admin dashboard.
- `npm run generate:types` / `generate:importmap` after Payload schema changes.
- `.claude/launch.json` holds preview configs.
- No automated test suite; `npm run lint` only.
