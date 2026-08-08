import type { Metadata } from "next";
import { CalendarClock, FileCheck2, ShieldCheck, Trophy, Users } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { RouteHero } from "@/components/pages/RouteHero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Organizer"
};

const tools = [
  { title: "Create tournament", text: "Set games, rounds, maps and registration windows.", icon: Trophy },
  { title: "Roster verification", text: "Review captains, UIDs, guardian placeholders and team locks.", icon: Users },
  { title: "Schedule control", text: "Publish server-authoritative check-in and room-release windows.", icon: CalendarClock },
  { title: "Evidence queue", text: "Review gameplay clips, result screenshots and disputes.", icon: FileCheck2 },
  { title: "Integrity signatures", text: "Require two human signatures for high-impact enforcement.", icon: ShieldCheck }
];

export default function OrganizerPage() {
  return (
    <>
      <RouteHero
        eyebrow="Organizer console"
        title="Run strict tournaments without noise."
        description="Create events, lock rosters, release rooms and manage evidence with auditable controls."
      >
        <Button>Create Tournament</Button>
      </RouteHero>
      <PageContainer className="section-spacing">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Card className="p-5" key={tool.title}>
                <Icon aria-hidden className="mb-5 h-7 w-7" />
                <h2 className="text-xl font-extrabold">{tool.title}</h2>
                <p className="mt-3 text-sm leading-6 text-textSecondary">{tool.text}</p>
              </Card>
            );
          })}
        </div>
      </PageContainer>
    </>
  );
}
