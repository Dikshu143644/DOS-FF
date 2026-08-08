import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Users } from "lucide-react";
import type { Tournament } from "@/data/tournaments";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { TournamentStatusChip } from "@/components/tournament/tournament-status-chip";
import { OrganizerRow } from "@/components/tournament/organizer-row";
import { formatCurrency } from "@/lib/utils";

export type TournamentCardProps = Pick<
  Tournament,
  | "id"
  | "slug"
  | "title"
  | "game"
  | "mode"
  | "status"
  | "teamsRegistered"
  | "teamCapacity"
  | "prizePool"
  | "entryFee"
  | "map"
  | "deadline"
  | "imageSrc"
  | "artworkSrc"
  | "organizer"
>;

export function TournamentCard({
  slug,
  title,
  game,
  mode,
  status,
  teamsRegistered,
  teamCapacity,
  prizePool,
  entryFee,
  map,
  deadline,
  imageSrc,
  artworkSrc,
  organizer
}: TournamentCardProps) {
  const capacity = Math.round((teamsRegistered / teamCapacity) * 100);

  return (
    <article className="group relative min-h-[420px] overflow-hidden rounded-hero bg-slate-950 text-white shadow-floating">
      <Image
        alt={`${title} cover`}
        className="object-cover opacity-72 transition duration-500 group-hover:scale-105"
        fill
        sizes="(max-width: 768px) 90vw, 420px"
        src={imageSrc}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,18,0.18),rgba(8,12,18,0.94))]" />
      <Image
        alt=""
        className="absolute bottom-16 right-3 h-auto max-h-[210px] w-[42%] object-contain drop-shadow-2xl transition duration-500 group-hover:-translate-y-2"
        height={320}
        sizes="180px"
        src={artworkSrc}
        width={220}
      />
      <div className="relative z-10 flex min-h-[420px] flex-col justify-between p-5">
        <div className="flex items-start justify-between gap-3">
          <TournamentStatusChip status={status} />
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-extrabold">
            {game === "FREE_FIRE" ? "FREE FIRE" : "BGMI"}
          </span>
        </div>
        <div>
          <OrganizerRow organizer={organizer} />
          <h3 className="mt-5 text-2xl font-extrabold leading-tight">{title}</h3>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold uppercase text-slate-300">
            <span>{mode}</span>
            {map ? (
              <span className="inline-flex items-center gap-1">
                <MapPin aria-hidden className="h-3.5 w-3.5 text-accent" />
                {map}
              </span>
            ) : null}
          </div>
          <div className="mt-5 grid gap-4 rounded-card border border-white/10 bg-black/25 p-4 backdrop-blur-xl sm:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">Prize Pool</p>
              <p className="font-numeric text-xl font-extrabold tabular-nums">
                {formatCurrency(prizePool)}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">Entry</p>
              <p className="font-numeric text-xl font-extrabold tabular-nums">
                {entryFee ? formatCurrency(entryFee) : "Free"}
              </p>
            </div>
            <div className="sm:col-span-2">
              <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <Users aria-hidden className="h-3.5 w-3.5 text-accent" />
                  Registered
                </span>
                <span>
                  {teamsRegistered}/{teamCapacity}
                </span>
              </div>
              <ProgressBar value={capacity} />
            </div>
          </div>
          {deadline ? (
            <p className="mt-4 text-xs font-bold uppercase text-slate-300">
              Deadline: {deadline}
            </p>
          ) : null}
          <div className="mt-5 flex gap-3">
            <Button href={`/tournaments/${slug}`} size="sm">
              View Details
            </Button>
            <Link
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 transition group-hover:bg-white group-hover:text-textPrimary"
              href={`/tournaments/${slug}`}
              aria-label={`Open ${title}`}
            >
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
