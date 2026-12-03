# Next.js Site

`package.json` name `hprc-site`, ESM (`"type": "module"`). Next 16, React 19.2, Tailwind v4.

## Layout
- `src/app/(site)/` — public pages: about, contact, events, hospitality, membership, pay-now, players, privacy, programmes, sports-centre, terms.
- `src/app/(site)/events/` — one folder per event page (e.g. `nq-2026`, `oct-nq-2026`, `telangana-state-championship-2026`, `hprc-club-championship-oct-26`), plus `[slug]`, `news`, `blogs`, `photo-gallery`, `video-gallery`, `newsletters`, `upcoming`, `past`.
- `src/app/(payload)/` — CMS admin + `/cms-api`. See [[Payload CMS]].
- `src/app/(manage)/admin/` — `registrations` and `bot`. See [[Admin Dashboard]].
- `src/app/api/admin/{document,export}` — proxies to PHP admin API; `src/app/api/tsec-bot` — [[Event Help Bot]].
- `src/lib/` — data access (`news.ts`, `events.ts`, `results.ts`, `galleries.ts`, `pages.ts`, `site.ts`, `admin-api.ts` server-only, `cms-auth.ts`).
- `src/content/` — legacy hard-coded content, shrinking as CMS phases land; also `club-tournaments.ts`.
- `src/components/{ui,layout,navigation,blocks,events,results,admin,payload}`.

## Gotchas
- Prod listens on **port 4000**, pm2 uses Node 22 via nvm. See [[Deploy]].
- `npm run dev:php` points at a hard-coded Windows PHP path.
