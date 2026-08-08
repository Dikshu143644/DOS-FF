import Image from "next/image";
import Link from "next/link";
import type { TournamentCardProps } from "@/components/tournament/tournament-card";
import { TournamentStatusChip } from "@/components/tournament/tournament-status-chip";
import { formatCurrency } from "@/lib/utils";

export function TournamentCardMobile({
  slug,
  title,
  game,
  status,
  prizePool,
  teamsRegistered,
  teamCapacity,
  imageSrc
}: TournamentCardProps) {
  return (
    <Link
      className="relative block min-h-[260px] min-w-[292px] overflow-hidden rounded-hero bg-slate-950 p-4 text-white shadow-card"
      href={`/tournaments/${slug}`}
    >
      <Image
        alt={`${title} cover`}
        className="object-cover opacity-70"
        fill
        sizes="292px"
        src={imageSrc}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
      <div className="relative z-10 flex h-full min-h-[232px] flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <TournamentStatusChip status={status} />
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-extrabold">
            {game === "FREE_FIRE" ? "FREE FIRE" : "BGMI"}
          </span>
        </div>
        <div>
          <h3 className="text-xl font-extrabold">{title}</h3>
          <p className="mt-2 font-numeric text-2xl font-extrabold tabular-nums">
            {formatCurrency(prizePool)}
          </p>
          <p className="mt-1 text-xs font-bold uppercase text-slate-300">
            {teamsRegistered}/{teamCapacity} Teams
          </p>
        </div>
      </div>
    </Link>
  );
}
