import type { Metadata } from "next";
import { tournaments } from "@/data/tournaments";
import { PageContainer } from "@/components/layout/PageContainer";
import { RouteHero } from "@/components/pages/RouteHero";
import { TournamentFilters } from "@/components/tournament/TournamentFilters";
import { TournamentCard } from "@/components/tournament/tournament-card";

export const metadata: Metadata = {
  title: "Tournaments"
};

export default function TournamentsPage() {
  return (
    <>
      <RouteHero
        eyebrow="Tournament discovery"
        title="Find your next verified drop."
        description="Search BGMI and Free Fire events with clear registration state, team capacity, prize details and human-reviewed rules."
      />
      <PageContainer className="section-spacing">
        <TournamentFilters />
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {tournaments.map((tournament) => (
            <TournamentCard key={tournament.id} {...tournament} />
          ))}
        </div>
      </PageContainer>
    </>
  );
}
