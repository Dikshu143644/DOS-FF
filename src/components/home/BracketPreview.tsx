import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";

const rounds = [
  ["Team Alpha", "Team Omega"],
  ["Team Vortex", "Team Origin"],
  ["Team Infinity", "Team Dynasty"],
  ["Team Nova", "Team Eclipse"]
];

export function BracketPreview() {
  return (
    <section className="section-spacing">
      <PageContainer>
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <MotionReveal>
            <SectionHeader
              eyebrow="Bracket preview"
              title="A readable path from qualifiers to champion."
              description="Bracket nodes stay compact on desktop and stack cleanly on mobile."
            />
          </MotionReveal>
          <Badge tone="lime">Server-authoritative rounds</Badge>
        </div>
        <MotionReveal delay={0.1}>
          <Card className="overflow-hidden p-4">
            <div className="grid gap-4 lg:grid-cols-[1fr_0.65fr_0.42fr]">
              <div className="grid gap-3">
                {rounds.map((pair) => (
                  <div className="grid gap-2 rounded-card bg-slate-50 p-3" key={pair.join("-")}>
                    {pair.map((team) => (
                      <div
                        className="flex min-h-12 items-center justify-between rounded-xl border border-[var(--border-soft)] bg-white px-4"
                        key={team}
                      >
                        <span className="font-bold text-textPrimary">{team}</span>
                        <span className="font-numeric text-sm font-extrabold text-textMuted tabular-nums">
                          --
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="grid content-center gap-6">
                {["Semi Final A", "Semi Final B"].map((round) => (
                  <div className="rounded-card border border-lime-200 bg-accentSoft p-4" key={round}>
                    <p className="text-xs font-extrabold uppercase text-textMuted">{round}</p>
                    <p className="mt-2 text-lg font-extrabold">Winner advances</p>
                  </div>
                ))}
              </div>
              <div className="grid content-center">
                <div className="rounded-hero bg-slate-950 p-6 text-white shadow-floating">
                  <p className="text-xs font-extrabold uppercase text-accent">Grand Final</p>
                  <p className="mt-3 text-3xl font-extrabold">Champion slot</p>
                  <p className="mt-3 text-sm text-slate-300">Final result requires verified evidence closeout.</p>
                </div>
              </div>
            </div>
          </Card>
        </MotionReveal>
      </PageContainer>
    </section>
  );
}
