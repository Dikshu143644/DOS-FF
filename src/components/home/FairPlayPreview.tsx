import { FileCheck2, Lock, Scale, ShieldCheck, UserCheck } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";

const features = [
  { label: "AI-assisted evidence analysis", icon: ShieldCheck },
  { label: "Gameplay evidence submission", icon: FileCheck2 },
  { label: "Human review and verification", icon: UserCheck },
  { label: "Secure evidence handling", icon: Lock },
  { label: "Protected appeal process", icon: Scale }
];

export function FairPlayPreview() {
  return (
    <section className="section-spacing bg-[linear-gradient(180deg,rgba(253,255,245,0.8),rgba(248,250,252,0.7))]">
      <PageContainer>
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <MotionReveal>
            <SectionHeader
              eyebrow="Fair-play and evidence review"
              title="Strict where it matters. Human where it counts."
              description="AI provides advisory signals only. Human reviewers make final decisions."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge tone="lime">Evidence protected</Badge>
              <Badge tone="blue">Review logged</Badge>
              <Badge tone="green">Appeals preserved</Badge>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <Card className="grid gap-3 p-4 sm:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    className="rounded-card border border-[var(--border-soft)] bg-white/80 p-4"
                    key={feature.label}
                  >
                    <Icon aria-hidden className="mb-4 h-6 w-6 text-textPrimary" />
                    <p className="text-sm font-extrabold text-textPrimary">{feature.label}</p>
                  </div>
                );
              })}
              <div className="rounded-card bg-slate-950 p-4 text-white sm:col-span-2">
                <p className="text-sm font-extrabold uppercase text-accent">
                  AI CANNOT BAN PLAYERS.
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Permanent bans and disqualifications require two distinct human signatures.
                </p>
              </div>
            </Card>
          </MotionReveal>
        </div>
      </PageContainer>
    </section>
  );
}
