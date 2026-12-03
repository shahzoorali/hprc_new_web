# Admin Dashboard

`src/app/(manage)/admin/` (separate from Payload's `/admin` CMS UI — check routing in README).

- `/admin/registrations`, `/admin/registrations/[event]/[id]`, `/admin/registrations/tournaments`.
- `/admin/bot` — [[Event Help Bot]] monitoring.
- Login with `ADMIN_PASSWORD`, session JWT signed with `ADMIN_SESSION_SECRET` (jose). Login redirects back to the requested page.
- Data via server-only `src/lib/admin-api.ts` → `PAYMENT_API_BASE` + `payment/api/admin/*.php`, header `X-Admin-Token` = `ADMIN_API_TOKEN`.
- CSV export and document proxy in `src/app/api/admin/`.
- Shows stabling widgets and ledger checks — [[Stabling Inventory]].
