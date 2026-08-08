import { Activity, MapPin } from "lucide-react";
import { liveMatches } from "@/data/liveMatches";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function LiveMatchTracker() {
  return (
    <section className="section-spacing bg-white/40">
      <PageContainer>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <MotionReveal>
            <SectionHeader
              eyebrow="Live match tracker"
              title="Follow match state without guessing."
              description="Scores, maps and review states stay visible with labels, not color alone."
            />
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <Card className="overflow-hidden p-3">
              <div className="grid gap-3">
                {liveMatches.map((match) => (
                  <div
                    className="grid gap-4 rounded-card border border-[var(--border-soft)] bg-white/80 p-4 md:grid-cols-[1fr_auto_1fr_auto] md:items-center"
                    key={match.id}
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-slate-950 text-sm font-extrabold text-accent">
                        {match.team
                          .split(" ")
                          .map((word) => word[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                      <div>
                        <p className="font-extrabold text-textPrimary">{match.team}</p>
                        <p className="flex items-center gap-1 text-xs font-bold uppercase text-textMuted">
                          <Activity aria-hidden className="h-3.5 w-3.5" />
                          Active squad
                        </p>
                      </div>
                    </div>
                    <div className="font-numeric text-3xl font-extrabold tabular-nums md:text-center">
                      {match.score}
                    </div>
                    <div className="flex items-center gap-3 md:justify-end">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-sm font-extrabold text-textPrimary">
                        {match.opponent
                          .split(" ")
                          .map((word) => word[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                      <div>
                        <p className="font-extrabold text-textPrimary">{match.opponent}</p>
                        <p className="flex items-center gap-1 text-xs font-bold uppercase text-textMuted">
                          <MapPin aria-hidden className="h-3.5 w-3.5" />
                          {match.map}
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={match.status} />
                  </div>
                ))}
              </div>
            </Card>
          </MotionReveal>
        </div>
      </PageContainer>
    </section>
  );
}
