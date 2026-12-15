# Photography Contest

HPRC Amateur Polo Photography Contest 2026 (slug `polo-photo-2026-12`). Open to all amateurs, Rs 1,000 fee, shoot 17–20 Dec 2026, register by 16 Dec, submit up to 10 photos by 30 Dec. Top photo = cover of The Great Indian Chukker Vol 03. Contact Affan Intekhab.

## Pages
- `/events/polo-photography-contest-dec-26` — info + entry form (`src/components/events/photo-contest-page.tsx`, `photo-contest-form.tsx`).
- `.../success` — shows entry number `PC-0001` style; `status=reception` for pay-at-reception.
- `.../submit` — entrant signs in with entry no + registered mobile, uploads one file per request (JPG/PNG/HEIC/TIFF, 25 MB each).
- Display copy: `src/content/photo-contest.ts`. Server truth (fee, deadlines, flags, max photos, sheet URL): `payment/photo_contest.php`.

## Sponsor
Fujifilm is the official sponsor. Logo at `public/events/photo-contest-2026/fujifilm.png` (cropped from the sponsor PDF). Shown by `PhotoContestSponsor` (`src/components/events/photo-contest-sponsor.tsx`) under the hero on the contest, success and submit pages, and on the homepage contest card. All participant emails go through `photo_contest_with_sponsor()` in `payment/photo_contest.php`, which inserts the logo (absolute hprc.in URL) above the email footer. Staff notification emails don't carry it.

## Note to contestants
Club letter HPRC/PHOTO/2026/02 (14 Dec) is on the contest page as the `#when-and-where` section (sessions 6–9 am / 5–7 pm / arena matches, match schedule, two FUJIFILM Corners, safety) plus PDF at `public/documents/HPRC_Photography_Contest_Note_to_Contestants.pdf`. The letter says to send photos to Affan; the site keeps the upload page as the official route, with Affan as the help contact. Success page and confirmation email link to the section. The tournament has two sponsors: Inhabit (presenting) and Radha TMT, both shown on the tournament page.

## Backend
- Tables `photo_contest_entries`, `photo_contest_photos` (`payment/sql/photo_contest.sql`).
- `photoContestRequestHandler.php` — saves entry; `payMethod=online` → CCAvenue, `reception` → status `Awaiting reception payment`.
- `photoContestResponseHandler.php` — CCAvenue callback; never downgrades a paid entry; emails + sheet after `fastcgi_finish_request()`.
- `photoContestUpload.php` — JSON list/upload/delete; paid entries only; CORS for hprc.in + localhost:3000. Files in `payment/uploads/photo_contest/photos/`.
- Sheet sync only on confirmation (online success or admin mark-paid). `webhookUrl` set 2026-12-03 (sheet 1EjkgS-LKDIWUeZIYF0Rjfcz9RlxSvzy51nmHVt3CHbc) — see [[Google Sheets Webhook]].

## Admin
- `/admin/registrations/photo-contest` (list, stats, CSV) and `/[id]` (details, photo previews/downloads, "Mark as paid" server action → `photo_contest_entry.php` POST, sends confirmation).
- PHP: `payment/api/admin/photo_contest_entries.php`, `photo_contest_entry.php`, `photo_contest_export.php`; files via `document.php?event=photo&dir=photos`.

## Gotchas
- Upload size: nginx `client_max_body_size` and php-fpm `upload_max_filesize`/`post_max_size` must allow ~26 MB (unconfirmed on prod).
- Registration auto-closes after `registrationClose` (IST) even if the flag is on.
