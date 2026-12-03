# Club Tournaments

Reusable members-only tournament registration (polo, ~every 4 months). Individual players, fixed fee, photo required.

- Table `club_tournament_entries` (`payment/sql/club_tournament_entries.sql`), column `tournament` = slug like `polo-2026-10`.
- Handlers `payment/clubTournamentRequestHandler.php` / `clubTournamentResponseHandler.php`.
- Registry `payment/club_tournaments.php` (source of truth) mirrored in `src/content/club-tournaments.ts` — keep fee / registrationOpen in sync.
- Components `src/components/events/club-tournament-*.tsx`; admin `/admin/registrations/tournaments` via `payment/api/admin/tournament*.php`.
- First edition: Oct 2026 polo, page `/events/hprc-club-championship-oct-26`, 29 Oct – 1 Nov.

Next edition: add registry entry in both files + thin page under `src/app/(site)/events/<slug>/`. See [[Generic Club Tournament Module]].
