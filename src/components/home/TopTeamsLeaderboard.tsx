import { leaderboardTeams } from "@/data/leaderboard";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { formatNumber } from "@/lib/utils";

export function TopTeamsLeaderboard() {
  return (
    <section className="section-spacing">
      <PageContainer>
        <MotionReveal>
          <SectionHeader
            align="center"
            eyebrow="Top teams"
            title="Leaderboard pressure, integrity visible."
            description="Team rankings show points, wins and fair-play integrity scores together."
          />
        </MotionReveal>
        <MotionReveal delay={0.1}>
          <Card className="mt-10 overflow-hidden p-3">
            <div className="hidden grid-cols-[0.28fr_1fr_0.55fr_0.55fr_0.55fr] gap-3 border-b border-[var(--border-soft)] px-4 py-3 text-xs font-extrabold uppercase text-textMuted md:grid">
              <span>Rank</span>
              <span>Team</span>
              <span>Points</span>
              <span>Wins</span>
              <span>Integrity</span>
            </div>
            <div className="grid gap-2">
              {leaderboardTeams.map((team) => (
                <div
                  className="grid gap-3 rounded-card bg-white p-4 shadow-sm md:grid-cols-[0.28fr_1fr_0.55fr_0.55fr_0.55fr] md:items-center"
                  key={team.name}
                >
                  <span className="font-numeric text-2xl font-extrabold tabular-nums">#{team.rank}</span>
                  <div>
                    <p className="font-extrabold text-textPrimary">{team.name}</p>
                    <Badge className="mt-2" tone={team.game === "BGMI" ? "green" : "amber"}>
                      {team.game === "FREE_FIRE" ? "Free Fire" : "BGMI"}
                    </Badge>
                  </div>
                  <span className="font-numeric font-extrabold tabular-nums">{formatNumber(team.points)}</span>
                  <span className="font-numeric font-extrabold tabular-nums">{team.wins}</span>
                  <span className="font-numeric font-extrabold text-success tabular-nums">{team.integrity}%</span>
                </div>
              ))}
            </div>
          </Card>
        </MotionReveal>
      </PageContainer>
    </section>
  );
}
