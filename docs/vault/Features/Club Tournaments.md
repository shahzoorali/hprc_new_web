# Club Tournaments

Reusable members-only tournament registration (polo, ~every 4 months). Individual players, fixed fee, photo required.

- Table `club_tournament_entries` (`payment/sql/club_tournament_entries.sql`), column `tournament` = slug like `polo-2026-10`.
- Handlers `payment/clubTournamentRequestHandler.php` / `clubTournamentResponseHandler.php`.
- Registry `payment/club_tournaments.php` (source of truth) mirrored in `src/content/club-tournaments.ts` — keep fee / registrationOpen in sync.
- Components `src/components/events/club-tournament-*.tsx`; admin `/admin/registrations/tournaments` via `payment/api/admin/tournament*.php`.
- First edition: Oct 2026 polo, page `/events/hprc-club-championship-oct-26`, 29 Oct – 1 Nov.

Next edition: add registry entry in both files + thin page under `src/app/(site)/events/<slug>/`. See [[Generic Club Tournament Module]].

## Editions
- `polo-2026-10` — HPRC Club Championship, Oct 2026, `/events/hprc-club-championship-oct-26`. Its 6 entries were copied from the old `polo_oct2026` table on 2026-12-03 (ids kept); the old table is left untouched.
- `polo-2026-12` — HPRC Arena Polo Tournament, 17–20 Dec 2026, `/events/hprc-arena-polo-dec-26`. Entries close 6 Dec 6 PM IST (`registrationClose`), asks horses (`askHorses`). Full prospectus content in `src/components/events/arena-polo-dec-2026.tsx` passed as children of `<ClubTournamentRegistration>`; assets in `public/events/arena-polo-dec-2026/`, PDF in `public/documents/`. Sponsor: Inhabit.

## Optional per-edition settings (both PHP + TS)
- `registrationClose` — auto-close time (PHP `club_tournament_is_open()`, TS `isClubTournamentOpen()`).
- `askHorses` — own ponies / club horses / both, stored in column `horses` (added 2026-12 via ALTER in `club_tournament_entries.sql`).
