import { Medal } from "lucide-react";
import { HeroCardFrame, type HeroCardProps } from "@/components/home/hero-cards/HeroCardFrame";

export function PlayerRankCard(props: HeroCardProps) {
  return (
    <HeroCardFrame {...props}>
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-textPrimary text-accent">
          <Medal aria-hidden className="h-5 w-5" />
        </span>
        <div>
          <p className="font-numeric text-3xl font-extrabold tabular-nums">#1,256</p>
          <p className="text-xs font-extrabold uppercase text-textMuted">Top 2.1%</p>
        </div>
      </div>
    </HeroCardFrame>
  );
}
