import { ArrowRight, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SocialProof } from "@/components/home/SocialProof";

export function HeroCopy() {
  return (
    <div className="relative z-10 flex flex-col justify-center pt-28 lg:min-h-[760px] lg:pt-32">
      <p className="mb-5 inline-flex w-fit rounded-full bg-white/80 px-4 py-2 text-xs font-extrabold uppercase text-textPrimary shadow-card">
        NEXT-GEN BATTLE ROYALE ESPORTS
      </p>
      <h1 className="display-heading text-[44px] text-textPrimary sm:text-6xl lg:text-[76px] xl:text-[88px]">
        COMPETE.
        <br />
        PROVE.
        <br />
        <span className="text-accent [text-shadow:0_12px_40px_rgba(183,255,0,0.38)]">
          DOMINATE.
        </span>
      </h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-textSecondary md:text-lg">
        Join verified esports tournaments, track live matches, submit gameplay evidence,
        and compete in a secure fair-play ecosystem.
      </p>
      <div className="mt-8 grid gap-3 sm:flex">
        <Button href="/tournaments" icon={<ArrowRight aria-hidden className="h-4 w-4" />} size="lg">
          Explore Tournaments
        </Button>
        <Button href="/teams" icon={<Users aria-hidden className="h-4 w-4" />} size="lg" variant="secondary">
          Create Your Team
        </Button>
      </div>
      <SocialProof />
    </div>
  );
}
