import type { Metadata } from "next";
import { LockKeyhole, ShieldAlert, UserCheck, Users } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { RouteHero } from "@/components/pages/RouteHero";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Countdown } from "@/components/ui/Countdown";
import { ProgressBar } from "@/components/ui/ProgressBar";

export const metadata: Metadata = {
  title: "Team Lobby"
};

export default function TeamLobbyPage() {
  const members = ["Captain Aarav", "PlayerOne", "Viper", "Nova"];

  return (
    <>
      <RouteHero
        eyebrow="Team lobby"
        title="Ready state before room release."
        description="Captains manage rosters, check-in, locked credentials, match details and access audit."
      >
        <Countdown hours="00" minutes="15" seconds="00" />
      </RouteHero>
      <PageContainer className="section-spacing">
        <div className="grid gap-5 lg:grid-cols-[0.62fr_0.38fr]">
          <Card className="p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <Badge tone="lime">Team Alpha</Badge>
                <h2 className="mt-3 text-3xl font-extrabold">Squad roster</h2>
              </div>
              <Users aria-hidden className="h-8 w-8" />
            </div>
            <div className="mt-6 grid gap-3">
              {members.map((member, index) => (
                <div className="flex items-center justify-between rounded-card bg-slate-50 p-4" key={member}>
                  <div>
                    <p className="font-extrabold">{member}</p>
                    <p className="text-xs font-bold uppercase text-textMuted">{index === 0 ? "Captain" : "Member"}</p>
                  </div>
                  <span className="flex items-center gap-1 text-sm font-bold text-success">
                    <UserCheck aria-hidden className="h-4 w-4" />
                    UID verified
                  </span>
                </div>
              ))}
            </div>
          </Card>
          <div className="grid gap-5">
            <Card className="p-5">
              <LockKeyhole aria-hidden className="mb-4 h-6 w-6" />
              <h2 className="text-2xl font-extrabold">Locked credentials</h2>
              <p className="mt-2 text-sm leading-6 text-textSecondary">
                Server credentials release only when server time reaches the unlock window.
              </p>
              <ProgressBar className="mt-5" label="Ready state" value={100} />
              <Button className="mt-5 w-full">Check In Team</Button>
            </Card>
            <Card className="p-5">
              <ShieldAlert aria-hidden className="mb-4 h-6 w-6" />
              <h2 className="text-2xl font-extrabold">Access audit</h2>
              <p className="mt-2 text-sm text-textSecondary">No credential views recorded yet.</p>
              <Button className="mt-5 w-full" variant="secondary">Report a Problem</Button>
            </Card>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
