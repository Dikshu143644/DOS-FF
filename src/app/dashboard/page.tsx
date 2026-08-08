import type { Metadata } from "next";
import { AlertTriangle, CheckCircle2, ShieldCheck, UserCircle2 } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { RouteHero } from "@/components/pages/RouteHero";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Countdown } from "@/components/ui/Countdown";
import { ProgressBar } from "@/components/ui/ProgressBar";

export const metadata: Metadata = {
  title: "Dashboard"
};

export default function DashboardPage() {
  return (
    <>
      <RouteHero
        eyebrow="Player dashboard"
        title="Your match command center."
        description="Profile, verified UID, upcoming match, check-in and integrity state in one place."
      >
        <Badge tone="green">UID verified</Badge>
      </RouteHero>
      <PageContainer className="section-spacing">
        <div className="grid gap-5 lg:grid-cols-[0.36fr_0.64fr]">
          <Card className="p-5">
            <UserCircle2 aria-hidden className="mb-5 h-12 w-12 text-textPrimary" />
            <h2 className="text-2xl font-extrabold">PlayerOne</h2>
            <p className="mt-1 text-sm font-bold text-textMuted">Team Alpha · BGMI UID verified</p>
            <div className="mt-6 grid gap-4">
              <ProgressBar label="Profile" value={92} />
              <ProgressBar label="Security health" value={100} />
            </div>
          </Card>
          <Card className="p-5">
            <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <Badge tone="red">Upcoming match</Badge>
                <h2 className="mt-4 text-3xl font-extrabold">Team Alpha versus Team Omega</h2>
                <p className="mt-2 text-sm text-textSecondary">
                  Server-release countdown is authoritative. Browser time is display-only.
                </p>
              </div>
              <Countdown hours="00" minutes="45" seconds="30" />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button>Check In</Button>
              <Button href="/team-lobby" variant="secondary">Open Team Lobby</Button>
            </div>
          </Card>
          <Card className="p-5 lg:col-span-2">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { title: "Recent result", text: "Winner - Erangel qualifier", icon: CheckCircle2 },
                { title: "Security alert", text: "No account or device issues", icon: ShieldCheck },
                { title: "Appeal status", text: "No open appeals", icon: AlertTriangle }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div className="rounded-card bg-slate-50 p-4" key={item.title}>
                    <Icon aria-hidden className="mb-3 h-5 w-5" />
                    <p className="font-extrabold">{item.title}</p>
                    <p className="mt-1 text-sm text-textSecondary">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </PageContainer>
    </>
  );
}
