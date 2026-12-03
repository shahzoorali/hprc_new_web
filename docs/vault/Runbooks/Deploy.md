# Deploy

Prod: EC2 `t4g.medium` arm64, ap-south-1, SSH alias `aws-shahruq-mumbai` (user ubuntu). Root `/home/ubuntu/shahzoor/hprc.in`. Prod branch: `master` (verify).

1. Push to GitHub `master`.
2. `cd /home/ubuntu/shahzoor/hprc.in && git pull origin master`
3. PHP (`payment/**`) is live immediately.
4. Next.js: `. ~/.nvm/nvm.sh && nvm use 22`, `NODE_OPTIONS="--max-old-space-size=1536" npm run build`, then `pm2 restart hprc-site`.

Gotchas
- **Don't `rm -rf .next` first** — pm2 serves from it; build over the top.
- App is on port 4000, not 3000.
- Prod drift: `payment/.htaccess` (secret, stash before branch switch), untracked `logs/`, `payment/resend_to_sheets.php`, edited `package*.json`.
- php-fpm over-provisioned (`pm.max_children=20`); changing it needs approval — it serves live payments.
- After EBS resize: `growpart` + `resize2fs`.
