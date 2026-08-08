import { Trophy } from "lucide-react";
import { HeroCardFrame, type HeroCardProps } from "@/components/home/hero-cards/HeroCardFrame";

export function PrizePoolCard(props: HeroCardProps) {
  return (
    <HeroCardFrame {...props}>
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-textPrimary">
          <Trophy aria-hidden className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs font-extrabold uppercase text-textMuted">Prize Pool</p>
          <p className="font-numeric text-2xl font-extrabold text-textPrimary tabular-nums">
            ₹12,50,000
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs font-extrabold uppercase text-textSecondary">Total Prize</p>
    </HeroCardFrame>
  );
}
