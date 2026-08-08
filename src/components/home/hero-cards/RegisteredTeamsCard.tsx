import { Users } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { HeroCardFrame, type HeroCardProps } from "@/components/home/hero-cards/HeroCardFrame";

export function RegisteredTeamsCard(props: HeroCardProps) {
  return (
    <HeroCardFrame {...props}>
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-accent">
          <Users aria-hidden className="h-5 w-5" />
        </span>
        <div>
          <p className="font-numeric text-2xl font-extrabold tabular-nums">128 / 128</p>
          <p className="text-xs font-extrabold uppercase text-textMuted">Full Capacity</p>
        </div>
      </div>
      <ProgressBar className="mt-4" value={100} />
    </HeroCardFrame>
  );
}
