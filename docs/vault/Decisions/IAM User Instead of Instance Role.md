# IAM User Instead of Instance Role

- **Date:** 2026-09-01
- **Context:** Instance role `hprc-ec2-role` was deleted in the console, breaking SES emails and S3 backups.
- **Decision:** Use IAM user `hprc-site-new` with scoped inline policies (`hprc-cms-backup-s3`, `hprc-secrets-read`); static keys in `~/.aws/credentials` and php-fpm `www.conf`.
- **Trade-off:** long-lived static credentials, accepted by the user. Details in `docs/aws-s3-backup-access.md`. See [[Backups and Cron]].
