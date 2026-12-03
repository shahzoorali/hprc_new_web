# Architecture

```
            browser
               |
         hprc.in (EC2 t4g.medium arm64, ap-south-1)
        /                         \
 pm2 "hprc-site" (port 4000)     php-fpm 8.4  ->  /payment/*.php
 Next.js 16 + Payload 3           |  CCAvenue (payment gateway)
  |  (site) public pages          |  MySQL (remote host, tables per event)
  |  (payload) /admin CMS, /cms-api|  SES email via Secrets Manager "hprc"
  |  (manage) /admin/registrations |  Google Apps Script webhooks -> Sheets
  |  api/tsec-bot -> Bedrock       |  uploads in payment/uploads (gitignored)
  |                                 |
  +-- MongoDB Atlas M0 (CMS)        |
  +-- server-only admin-api.ts --X-Admin-Token--> payment/api/admin/*.php
  +-- S3 bucket hprc.in: media/* (public, path-style URLs), hprc-cms/* (backups)
```

- Three root layouts, no `src/app/layout.tsx`: `(site)`, `(payload)`, `(manage)`. See [[Next.js Site]].
- CMS owns marketing content; registrations/payments are PHP ([[Payments Stay in PHP]]).
- Event pages (`src/app/(site)/events/<slug>/`) post forms to PHP handlers ([[Event Registrations]]).
- Media images on S3 must use path-style `https://s3.ap-south-1.amazonaws.com/hprc.in/...` (bucket name has dots → TLS fails on virtual-hosted URLs); `next.config.ts` pins this.
- Box is shared with another pm2 app (`der-2026`), redis, coturn. See [[Deploy]].
