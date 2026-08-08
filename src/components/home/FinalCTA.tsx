import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { dosArenaAssets } from "@/data/assets";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function FinalCTA() {
  return (
    <section className="section-spacing">
      <PageContainer>
        <MotionReveal>
          <div className="relative min-h-[520px] overflow-hidden rounded-[32px] bg-slate-950 p-6 text-white shadow-floating md:p-10">
            <Image
              alt="DOS Arena map background"
              className="object-cover opacity-62"
              fill
              sizes="(max-width: 768px) 100vw, 1440px"
              src={dosArenaAssets.hero.mapBackground}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,12,18,0.95),rgba(8,12,18,0.58),rgba(8,12,18,0.82))]" />
            <div className="absolute right-8 top-8 hidden h-10 w-10 rounded-full border border-lime-300/60 md:block" />
            <div className="absolute right-28 top-20 hidden h-7 w-7 rounded-full border border-white/40 md:block" />
            <Image
              alt="BGMI UAZ Skullcrusher"
              className="absolute bottom-5 right-[18%] z-10 hidden h-auto w-[34%] object-contain drop-shadow-2xl md:block"
              height={420}
              sizes="480px"
              src={dosArenaAssets.vehicles.bgmiUaz}
              width={560}
            />
            <Image
              alt="Free Fire purple jeep"
              className="absolute bottom-0 right-0 z-20 h-auto w-[52%] max-w-[520px] object-contain drop-shadow-2xl"
              height={420}
              sizes="(max-width: 768px) 70vw, 520px"
              src={dosArenaAssets.vehicles.freeFireJeep}
              width={560}
            />
            <div className="relative z-30 max-w-2xl">
              <p className="mb-4 inline-flex rounded-full bg-accent px-4 py-2 text-xs font-extrabold uppercase text-textPrimary">
                Final drop
              </p>
              <h2 className="display-heading text-5xl md:text-7xl">
                READY TO DROP IN AND MAKE HISTORY?
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
                Thousands of players. Verified tournaments. One champion.
              </p>
              <div className="mt-8 grid gap-3 sm:flex">
                <Button href="/tournaments" icon={<ArrowRight aria-hidden className="h-4 w-4" />}>
                  Explore Tournaments
                </Button>
                <Button href="/teams" variant="secondary">
                  Create Your Team
                </Button>
              </div>
            </div>
          </div>
        </MotionReveal>
      </PageContainer>
    </section>
  );
}
