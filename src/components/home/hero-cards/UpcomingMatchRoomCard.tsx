import { Headphones, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroCardFrame, type HeroCardProps } from "@/components/home/hero-cards/HeroCardFrame";

export function UpcomingMatchRoomCard(props: HeroCardProps) {
  return (
    <HeroCardFrame tone="dark" {...props}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs font-extrabold uppercase text-slate-300">Match Room</p>
        <Headphones aria-hidden className="h-4 w-4 text-accent" />
      </div>
      <h3 className="text-lg font-extrabold leading-tight text-white">
        Team Alpha versus Team Omega
      </h3>
      <p className="mt-2 text-xs font-bold uppercase text-slate-400">Today · 7:30 PM IST</p>
      <div className="mt-4 rounded-card border border-white/10 bg-black/20 p-3 text-xs font-bold text-slate-300">
        <LockKeyhole aria-hidden className="mr-2 inline h-4 w-4 text-accent" />
        Server time is authoritative.
      </div>
      <Button className="mt-4 w-full" size="sm" variant="primary">
        Enter Match Room
      </Button>
    </HeroCardFrame>
  );
}
