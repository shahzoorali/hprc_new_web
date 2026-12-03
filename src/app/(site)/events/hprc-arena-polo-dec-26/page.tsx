import { ArenaPoloDec2026Content } from "@/components/events/arena-polo-dec-2026";
import { ClubTournamentRegistration } from "@/components/events/club-tournament-registration";
import { getClubTournament } from "@/content/club-tournaments";

const tournament = getClubTournament("polo-2026-12")!;

export const metadata = {
  title: `${tournament.name}, ${tournament.edition}`,
  description: tournament.description,
};

export default function Page() {
  return (
    <ClubTournamentRegistration tournament={tournament}>
      <ArenaPoloDec2026Content />
    </ClubTournamentRegistration>
  );
}
