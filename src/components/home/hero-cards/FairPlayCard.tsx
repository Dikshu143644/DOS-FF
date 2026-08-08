import { ShieldCheck } from "lucide-react";
import { HeroCardFrame, type HeroCardProps } from "@/components/home/hero-cards/HeroCardFrame";

export function FairPlayCard(props: HeroCardProps) {
  return (
    <HeroCardFrame tone="green" {...props}>
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-textPrimary shadow-card">
          <ShieldCheck aria-hidden className="h-6 w-6" />
        </span>
        <div>
          <p className="font-numeric text-4xl font-extrabold tabular-nums">100%</p>
          <p className="text-xs font-extrabold uppercase text-textSecondary">
            All Systems Clear
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs font-bold text-textSecondary">Fair-play verified</p>
    </HeroCardFrame>
  );
}
