import type { Metadata } from "next";
import { leaderboardTeams } from "@/data/leaderboard";
import { PageContainer } from "@/components/layout/PageContainer";
import { RouteHero } from "@/components/pages/RouteHero";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Leaderboard"
};

export default function LeaderboardPage() {
  return (
    <>
      <RouteHero
        eyebrow="Leaderboard"
        title="Top teams, visible integrity."
        description="Rankings combine points, wins and fair-play health so competition stays credible."
      />
      <PageContainer className="section-spacing">
        <div className="grid gap-5">
          {leaderboardTeams.map((team) => (
            <Card className="grid gap-5 p-5 md:grid-cols-[0.18fr_1fr_0.6fr_0.6fr] md:items-center" key={team.name}>
              <div className="font-numeric text-4xl font-extrabold tabular-nums">#{team.rank}</div>
              <div>
                <h2 className="text-2xl font-extrabold">{team.name}</h2>
                <Badge className="mt-2" tone={team.game === "BGMI" ? "green" : "amber"}>
                  {team.game === "FREE_FIRE" ? "Free Fire" : "BGMI"}
                </Badge>
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase text-textMuted">Points</p>
                <p className="font-numeric text-2xl font-extrabold tabular-nums">{formatNumber(team.points)}</p>
              </div>
              <ProgressBar label="Integrity" value={team.integrity} />
            </Card>
          ))}
        </div>
      </PageContainer>
    </>
  );
}
