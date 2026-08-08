import type { Metadata } from "next";
import { UsersRound } from "lucide-react";
import { leaderboardTeams } from "@/data/leaderboard";
import { PageContainer } from "@/components/layout/PageContainer";
import { RouteHero } from "@/components/pages/RouteHero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

export const metadata: Metadata = {
  title: "Teams"
};

export default function TeamsPage() {
  return (
    <>
      <RouteHero
        eyebrow="Teams"
        title="Build a verified roster."
        description="Create squads, verify UIDs, assign captains and prepare for match-room release."
      >
        <Button href="/team-lobby" icon={<UsersRound aria-hidden className="h-4 w-4" />}>
          Open Team Lobby
        </Button>
      </RouteHero>
      <PageContainer className="section-spacing">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {leaderboardTeams.slice(0, 3).map((team) => (
            <Card className="p-5" key={team.name}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-extrabold">{team.name}</h2>
                  <p className="text-sm font-bold text-textMuted">Captain verified</p>
                </div>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-slate-950 font-extrabold text-accent">
                  {team.name.split(" ").map((word) => word[0]).join("")}
                </span>
              </div>
              <div className="mt-6 grid gap-4">
                <ProgressBar label="UID verification" value={100} />
                <ProgressBar label="Ready state" value={team.rank === 1 ? 100 : 75} />
              </div>
              <Button className="mt-6 w-full" href="/team-lobby" variant="secondary">
                Manage Team
              </Button>
            </Card>
          ))}
        </div>
      </PageContainer>
    </>
  );
}
