# Secrets and Env

Names only. `.env*` is gitignored except `.env.example`. Prod Next env in `.env.production.local`.

Next.js: `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `ADMIN_API_TOKEN`, `PAYMENT_API_BASE`, `DATABASE_URI`, `PAYLOAD_SECRET`, `BACKUP_S3_URI` (optional), `TSEC_BOT_MODEL`, `TSEC_BOT_AWS_REGION`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_NAME`. Prod `.env` holds `STABLING_ADMIN_KEY`.

PHP (read by `hprc_secret()` in `payment/config.php`: env → `$_SERVER` → untracked `payment/secrets.php` array → exit 500): `DB_PASS`, `CCAVENUE_WORKING_KEY`, `CCAVENUE_ACCESS_CODE`, optional `DB_HOST`/`DB_USER`/`DB_NAME` (defaults in `dbconnect.php`). `crypto.php` and `dbconnect.php` load `config.php`. Also `ADMIN_API_TOKEN` via `payment/.htaccess` SetEnv (uncommitted); AWS keys in php-fpm pool `www.conf` env; SES creds from Secrets Manager `hprc`.

Gotcha: `DATABASE_URI` has an unquoted `&`, so `set -a; . .env.production.local` silently breaks. Extract with `export DATABASE_URI="$(grep -m1 '^DATABASE_URI=' .env.production.local | cut -d= -f2-)"` (same for `PAYLOAD_SECRET`) before `npx payload run`.

DB password and CCAvenue keys were hard-coded in tracked PHP until 2026-12-03; they remain in git history, so rotate them. See [[PHP Payment App]].
