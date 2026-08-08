import type { Metadata } from "next";
import { FileCheck2, LockKeyhole, Scale, ShieldCheck, UserCheck } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { RouteHero } from "@/components/pages/RouteHero";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Fair Play"
};

const features = [
  { title: "AI-assisted evidence analysis", icon: ShieldCheck },
  { title: "Gameplay evidence submission", icon: FileCheck2 },
  { title: "Human review and verification", icon: UserCheck },
  { title: "Secure evidence handling", icon: LockKeyhole },
  { title: "Protected appeal process", icon: Scale }
];

export default function FairPlayPage() {
  return (
    <>
      <RouteHero
        eyebrow="Fair play"
        title="Advisory AI. Human enforcement."
        description="AI provides advisory signals only. Human reviewers make final decisions."
      >
        <Badge tone="lime">AI CANNOT BAN PLAYERS.</Badge>
      </RouteHero>
      <PageContainer className="section-spacing">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card className="p-5" key={feature.title}>
                <Icon aria-hidden className="mb-5 h-7 w-7 text-textPrimary" />
                <h2 className="text-lg font-extrabold">{feature.title}</h2>
              </Card>
            );
          })}
        </div>
        <Card className="mt-8 bg-slate-950 p-6 text-white">
          <h2 className="section-heading text-4xl">AI CANNOT BAN PLAYERS.</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
            Permanent bans and disqualifications require two distinct human signatures.
            Enforcement decisions are logged with evidence references, reviewer notes and protected appeal state.
          </p>
        </Card>
      </PageContainer>
    </>
  );
}
