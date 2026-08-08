import type { Metadata } from "next";
import Image from "next/image";
import { AlertTriangle, CheckCircle2, FileVideo2, Fingerprint, UserCheck } from "lucide-react";
import { dosArenaAssets } from "@/data/assets";
import { PageContainer } from "@/components/layout/PageContainer";
import { RouteHero } from "@/components/pages/RouteHero";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

export const metadata: Metadata = {
  title: "Integrity"
};

export default function IntegrityPage() {
  return (
    <>
      <RouteHero
        eyebrow="Integrity console"
        title="Evidence review with human accountability."
        description="AI CANNOT BAN PLAYERS. Permanent bans and disqualifications require two distinct human signatures."
      >
        <Badge tone="red">Human enforcement only</Badge>
      </RouteHero>
      <PageContainer className="section-spacing">
        <div className="grid gap-5 lg:grid-cols-[0.58fr_0.42fr]">
          <Card className="overflow-hidden p-0">
            <div className="relative aspect-video bg-slate-950">
              <Image
                alt="Evidence viewer map"
                className="object-cover opacity-74"
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                src={dosArenaAssets.maps.erangel}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
              <div className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase text-textPrimary">
                Evidence viewer
              </div>
            </div>
            <div className="grid gap-3 p-5 md:grid-cols-3">
              {[
                { label: "Timeline markers", icon: FileVideo2 },
                { label: "Hash status valid", icon: Fingerprint },
                { label: "Reviewer notes open", icon: UserCheck }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div className="rounded-card bg-slate-50 p-4" key={item.label}>
                    <Icon aria-hidden className="mb-3 h-5 w-5" />
                    <p className="text-sm font-extrabold">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </Card>
          <div className="grid gap-5">
            <Card className="p-5">
              <AlertTriangle aria-hidden className="mb-4 h-6 w-6 text-warning" />
              <h2 className="text-2xl font-extrabold">Advisory AI signals</h2>
              <p className="mt-2 text-sm leading-6 text-textSecondary">
                AI provides advisory signals only. Human reviewers make final decisions.
              </p>
              <ProgressBar className="mt-5" label="Signal confidence" value={72} />
            </Card>
            <Card className="p-5">
              <CheckCircle2 aria-hidden className="mb-4 h-6 w-6 text-success" />
              <h2 className="text-2xl font-extrabold">Second reviewer assignment</h2>
              <p className="mt-2 text-sm text-textSecondary">Reviewer B required before any permanent enforcement.</p>
            </Card>
            <Card className="bg-slate-950 p-5 text-white">
              <h2 className="section-heading text-3xl">AI CANNOT BAN PLAYERS.</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Audit trail records evidence, advisory signals, reviewer notes and both human signatures.
              </p>
            </Card>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
