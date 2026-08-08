import { Radio } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { HeroCardFrame, type HeroCardProps } from "@/components/home/hero-cards/HeroCardFrame";

export function LiveTournamentCard(props: HeroCardProps) {
  return (
    <HeroCardFrame tone="dark" {...props}>
      <div className="flex items-start justify-between gap-4">
        <Badge tone="red">
          <Radio aria-hidden className="h-3 w-3" />
          Live
        </Badge>
        <span className="rounded-full bg-white/10 px-2 py-1 text-xs font-bold text-accent">
          32/32
        </span>
      </div>
      <h3 className="mt-4 text-lg font-extrabold text-white">DOS Championship #5</h3>
      <p className="mt-1 text-xs font-bold uppercase text-slate-300">Squad TPP</p>
      <div className="mt-5 border-t border-white/10 pt-4">
        <p className="text-2xl font-extrabold text-white tabular-nums">32/32</p>
        <p className="text-xs font-bold uppercase text-slate-400">Teams</p>
      </div>
    </HeroCardFrame>
  );
}
