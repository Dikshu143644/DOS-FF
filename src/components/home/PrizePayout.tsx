import Image from "next/image";
import { CreditCard, ShieldCheck } from "lucide-react";
import { dosArenaAssets } from "@/data/assets";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function PrizePayout() {
  return (
    <section className="section-spacing bg-[linear-gradient(180deg,rgba(244,248,255,0.68),rgba(248,250,252,0.9))]">
      <PageContainer>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <MotionReveal>
            <SectionHeader
              eyebrow="Prize and payout"
              title="Cash, skins and audited reward release."
              description="Payment-card details are handled by the payment provider. DOS Arena keeps payout state and review records visible."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge tone="lime">Winner ₹7,00,000</Badge>
              <Badge tone="blue">Runner up ₹3,00,000</Badge>
              <Badge tone="green">Top 4 rewards</Badge>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <Card className="grid gap-4 p-4 sm:grid-cols-2">
              <div className="rounded-hero bg-slate-950 p-5 text-white sm:col-span-2">
                <CreditCard aria-hidden className="mb-4 h-7 w-7 text-accent" />
                <p className="font-numeric text-4xl font-extrabold tabular-nums">₹12,50,000</p>
                <p className="mt-1 text-xs font-extrabold uppercase text-slate-300">Total prize pool</p>
              </div>
              {[dosArenaAssets.weapons.bgmiAkmGlacier, dosArenaAssets.weapons.freeFireMp40Cobra, dosArenaAssets.vehicles.bgmiUaz, dosArenaAssets.vehicles.freeFireJeep].map((asset, index) => (
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-hero bg-gradient-to-br from-slate-50 to-slate-200"
                  key={asset}
                >
                  <Image
                    alt={`Prize reward ${index + 1}`}
                    className="object-contain p-5 drop-shadow-2xl"
                    fill
                    sizes="(max-width: 768px) 45vw, 260px"
                    src={asset}
                  />
                  <div className="absolute bottom-4 left-1/2 h-4 w-3/5 -translate-x-1/2 rounded-full bg-slate-950/20 blur-md" />
                </div>
              ))}
              <div className="rounded-card bg-accentSoft p-4 sm:col-span-2">
                <ShieldCheck aria-hidden className="mb-2 h-5 w-5" />
                <p className="text-sm font-bold text-textPrimary">
                  High-impact payout changes require confirmation and human review.
                </p>
              </div>
            </Card>
          </MotionReveal>
        </div>
      </PageContainer>
    </section>
  );
}
