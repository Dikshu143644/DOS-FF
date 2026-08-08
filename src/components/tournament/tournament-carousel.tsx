import { tournaments } from "@/data/tournaments";
import { TournamentCard } from "@/components/tournament/tournament-card";
import { TournamentCardMobile } from "@/components/tournament/tournament-card-mobile";

export function TournamentCarousel() {
  return (
    <>
      <div className="hidden grid-cols-3 gap-5 lg:grid">
        {tournaments.map((tournament) => (
          <TournamentCard key={tournament.id} {...tournament} />
        ))}
      </div>
      <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-3 lg:hidden">
        {tournaments.map((tournament) => (
          <TournamentCardMobile key={tournament.id} {...tournament} />
        ))}
      </div>
    </>
  );
}
