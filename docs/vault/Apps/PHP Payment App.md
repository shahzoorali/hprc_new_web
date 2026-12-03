# PHP Payment App

`payment/` — plain PHP served by php-fpm at `https://hprc.in/payment`. Changes go live on `git pull` (no build).

- Per-event handler pairs: `<event>RequestHandler.php` (builds CCAvenue request; also handles ₹0/complimentary path) and `<event>ResponseHandler.php` (CCAvenue callback). Events: `ec2026`, `ecaug2026`, `nq2026`, `octNq2026`, `tsec2026`, `clubTournament`. Generic `ccavRequestHandler.php`/`ccavResponseHandler.php`, `crypto.php` (CCAvenue encryption).
- `dbconnect.php` — MySQL connection. Tables per event, schemas in `payment/sql/`.
- `InventoryManager*.php` — [[Stabling Inventory]].
- `mailer.php`, `email_templates.php`, PHPMailer — SES creds from Secrets Manager.
- `api/admin/*.php` — token-guarded (`_auth.php`, `X-Admin-Token`) admin API for [[Admin Dashboard]]; `api/stabling-available*.php` public.
- `view_proof.php` (public!) and `api/admin/document.php` resolve uploaded proof files by basename.
- `club_tournaments.php` — [[Club Tournaments]] registry.
- `scripts/rebuild_*_inventory.php`, `reconcileOrderEcAug.php`, `send_recovery_email.php` — ops scripts.

## Risks
- Secrets now come from `payment/config.php` (`hprc_secret()`), see [[Secrets and Env]]. Old values are still in git history — rotate DB password and CCAvenue keys. Prod needs `payment/secrets.php` (or env) **before** pulling this change, or payments return 500.
- `payment/proof_62.jpg` is a tracked user upload (possible PII).
- Prod has uncommitted `payment/.htaccess` holding `ADMIN_API_TOKEN`.
