import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarClock, FileCheck2, MapPin, ShieldCheck, Users } from "lucide-react";
import { getTournamentBySlug, tournaments } from "@/data/tournaments";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Countdown } from "@/components/ui/Countdown";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Tabs } from "@/components/ui/Tabs";
import { TournamentStatusChip } from "@/components/tournament/tournament-status-chip";
import { formatCurrency } from "@/lib/utils";

type DetailParams = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return tournaments.map((tournament) => ({ slug: tournament.slug }));
}

export async function generateMetadata({
  params
}: {
  params: DetailParams;
}): Promise<Metadata> {
  const { slug } = await params;
  const tournament = getTournamentBySlug(slug);
  return {
    title: tournament ? tournament.title : "Tournament"
  };
}

export default async function TournamentDetailPage({ params }: { params: DetailParams }) {
  const { slug } = await params;
  const tournament = getTournamentBySlug(slug);

  if (!tournament) {
    notFound();
  }

  const capacity = Math.round((tournament.teamsRegistered / tournament.teamCapacity) * 100);

  return (
    <>
      <section className="pt-28">
        <PageContainer>
          <div className="relative min-h-[560px] overflow-hidden rounded-[32px] bg-slate-950 p-6 text-white shadow-floating md:p-10">
            <Image
              alt={`${tournament.title} cover`}
              className="object-cover opacity-65"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1440px"
              src={tournament.imageSrc}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,12,18,0.96),rgba(8,12,18,0.66),rgba(8,12,18,0.84))]" />
            <Image
              alt=""
              className="absolute bottom-0 right-5 z-10 h-[70%] w-auto object-contain drop-shadow-2xl"
              height={560}
              sizes="320px"
              src={tournament.artworkSrc}
              width={360}
            />
            <div className="relative z-20 max-w-3xl">
              <TournamentStatusChip status={tournament.status} />
              <h1 className="display-heading mt-5 text-5xl md:text-7xl">{tournament.title}</h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">{tournament.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Badge tone="green">{tournament.game === "BGMI" ? "BGMI" : "Free Fire"}</Badge>
                <Badge tone="blue">{tournament.mode}</Badge>
                {tournament.map ? <Badge tone="slate">{tournament.map}</Badge> : null}
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-card border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
                  <p className="text-xs font-extrabold uppercase text-slate-300">Prize pool</p>
                  <p className="font-numeric text-2xl font-extrabold tabular-nums">
                    {formatCurrency(tournament.prizePool)}
                  </p>
                </div>
                <div className="rounded-card border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
                  <p className="text-xs font-extrabold uppercase text-slate-300">Teams</p>
                  <p className="font-numeric text-2xl font-extrabold tabular-nums">
                    {tournament.teamsRegistered}/{tournament.teamCapacity}
                  </p>
                </div>
                <div className="rounded-card border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
                  <p className="text-xs font-extrabold uppercase text-slate-300">Server countdown</p>
                  <Countdown className="justify-start text-white" hours="00" minutes="45" seconds="30" />
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button>Create Your Team</Button>
                <Button variant="secondary">Join Waitlist</Button>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <PageContainer className="section-spacing">
        <div className="grid gap-6 lg:grid-cols-[0.7fr_0.3fr]">
          <Card className="p-5">
            <Tabs
              items={[
                {
                  id: "overview",
                  label: "Overview",
                  content: (
                    <div className="grid gap-4 md:grid-cols-2">
                      {[
                        { label: "Schedule", icon: CalendarClock, values: tournament.schedule },
                        { label: "Rules", icon: ShieldCheck, values: tournament.rules },
                        { label: "Evidence", icon: FileCheck2, values: tournament.evidenceRequirements },
                        {
                          label: "Refund policy",
                          icon: Users,
                          values: [
                            "Entry refunds follow organizer policy before room release.",
                            "Payment-card details are handled by the payment provider."
                          ]
                        }
                      ].map((group) => {
                        const Icon = group.icon;
                        return (
                          <div className="rounded-card bg-slate-50 p-4" key={group.label}>
                            <Icon aria-hidden className="mb-3 h-5 w-5" />
                            <h2 className="text-lg font-extrabold">{group.label}</h2>
                            <ul className="mt-3 grid gap-2 text-sm leading-6 text-textSecondary">
                              {group.values.map((value) => (
                                <li key={value}>{value}</li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  )
                },
                {
                  id: "rounds",
                  label: "Rounds",
                  content: (
                    <div className="grid gap-3">
                      {["Check-in", "Qualifiers", "Semi finals", "Grand final"].map((round, index) => (
                        <div className="flex items-center justify-between rounded-card bg-slate-50 p-4" key={round}>
                          <div>
                            <p className="text-sm font-extrabold">{round}</p>
                            <p className="text-xs font-bold uppercase text-textMuted">Server time is authoritative</p>
                          </div>
                          <span className="font-numeric text-xl font-extrabold tabular-nums">0{index + 1}</span>
                        </div>
                      ))}
                    </div>
                  )
                },
                {
                  id: "teams",
                  label: "Teams",
                  content: (
                    <div className="grid gap-3 md:grid-cols-2">
                      {["Team Alpha", "Team Omega", "Team Vortex", "Team Origin"].map((team) => (
                        <div className="rounded-card border border-[var(--border-soft)] p-4" key={team}>
                          <p className="font-extrabold">{team}</p>
                          <p className="mt-1 text-xs font-bold uppercase text-textMuted">UID verified roster</p>
                        </div>
                      ))}
                    </div>
                  )
                }
              ]}
            />
          </Card>
          <div className="grid gap-4">
            <Card className="p-5">
              <h2 className="text-lg font-extrabold">Registration state</h2>
              <ProgressBar className="mt-4" label="Capacity" value={capacity} />
              <p className="mt-4 text-sm text-textSecondary">
                Browser time is display-only. Server deadlines and match-room release are authoritative.
              </p>
            </Card>
            <Card className="p-5">
              <h2 className="text-lg font-extrabold">Organizer</h2>
              <p className="mt-2 font-bold text-textSecondary">{tournament.organizer.name}</p>
              <p className="mt-4 flex items-center gap-2 text-sm font-bold text-textPrimary">
                <MapPin aria-hidden className="h-4 w-4 text-accent" />
                Region: India
              </p>
            </Card>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
