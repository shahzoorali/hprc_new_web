# HPRC website — vault index

Website for the Hyderabad Polo & Riding Club (hprc.in). A **Next.js 16** app (App Router, TS, Tailwind v4) with **Payload CMS 3** embedded (MongoDB Atlas) for marketing content, plus a separate **PHP payment/registration app** in `payment/` (CCAvenue, MySQL, SES email, Google Sheets webhooks). Runs on one EC2 box under pm2 + php-fpm. Event registrations, stabling inventory, an admin dashboard and a Bedrock-powered event help bot are the main moving parts.

## Core
- [[Architecture]]
- Apps: [[Next.js Site]] · [[Payload CMS]] · [[PHP Payment App]]

## Features
- [[Event Registrations]] — per-event PHP handler pairs, CCAvenue, sheets
- [[Club Tournaments]] — reusable members-only tournament module
- [[Photography Contest]] — Dec 2026 amateur polo photo contest, online/reception pay, photo uploads
- [[Stabling Inventory]]
- [[Admin Dashboard]] — `/admin/registrations`, `/admin/bot`
- [[Event Help Bot]] — `/api/tsec-bot` on Bedrock
- [[Results and News]] — results pages, news/blog seeding

## Runbooks
- [[Deploy]] · [[Local Dev]] · [[Secrets and Env]] · [[Backups and Cron]] · [[Google Sheets Webhook]] · [[New Event Checklist]]

## Decisions
- [[Payload CMS with MongoDB]] · [[Payments Stay in PHP]] · [[IAM User Instead of Instance Role]] · [[Generic Club Tournament Module]]

## Sessions
- `Sessions/` — handoff notes (none yet). Templates in `Templates/`.

## Existing repo docs
| File | Status |
| --- | --- |
| `README.md` | current (stack, layouts, CMS setup gotchas) |
| `docs/aws-s3-backup-access.md` | current (IAM user, S3 backup) |
| `docs/information-architecture.md` | outdated? pre-CMS IA plan |
| `docs/layout-wireframes.md` | outdated? early design |
| `HPRC_REDESIGN_GUIDE.md`, `HPRC_REDESIGN_EXECUTIVE_SUMMARY.md` | historical redesign docs |
| `LEADERSHIP_PAGE_COMPARISON.md`, `CLEANUP_PLAN.md` | historical |
