import { Clock3 } from "lucide-react";
import { Countdown } from "@/components/ui/Countdown";
import { HeroCardFrame, type HeroCardProps } from "@/components/home/hero-cards/HeroCardFrame";

export function MatchCountdownCard(props: HeroCardProps) {
  return (
    <HeroCardFrame tone="dark" {...props}>
      <div className="mb-3 flex items-center justify-center gap-2 text-xs font-extrabold uppercase text-accent">
        <Clock3 aria-hidden className="h-4 w-4" />
        Match Starts In
      </div>
      <Countdown className="text-white" />
    </HeroCardFrame>
  );
}
