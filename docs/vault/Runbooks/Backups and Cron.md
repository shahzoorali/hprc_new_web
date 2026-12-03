# Backups and Cron

- `scripts/backup-mongo.sh` — nightly mongodump of the CMS to `s3://hprc.in/hprc-cms/` (90-day lifecycle). Atlas M0 has **no snapshots**; this is the only backup. Schedule lives in the server crontab (unconfirmed exact time).
- AWS auth via IAM user `hprc-site-new` — see [[IAM User Instead of Instance Role]] and `docs/aws-s3-backup-access.md`.
- systemd journal capped at 200M.
