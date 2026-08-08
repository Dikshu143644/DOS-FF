"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { dosArenaAssets } from "@/data/assets";
import { FairPlayCard } from "@/components/home/hero-cards/FairPlayCard";
import { LiveTournamentCard } from "@/components/home/hero-cards/LiveTournamentCard";
import { MatchCountdownCard } from "@/components/home/hero-cards/MatchCountdownCard";
import { PlayerRankCard } from "@/components/home/hero-cards/PlayerRankCard";
import { PrizePoolCard } from "@/components/home/hero-cards/PrizePoolCard";
import { RegisteredTeamsCard } from "@/components/home/hero-cards/RegisteredTeamsCard";
import { UpcomingMatchRoomCard } from "@/components/home/hero-cards/UpcomingMatchRoomCard";

const desktopCardClass = "[&>div]:min-w-0";

export function HeroScene() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative mt-10 h-[650px] overflow-hidden rounded-[32px] border border-white/70 bg-slate-950 shadow-floating sm:h-[690px] lg:mt-0 lg:h-[700px] xl:h-[730px]">
      <Image
        alt="DOS Arena battleground atmosphere"
        className="object-cover opacity-64"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 58vw"
        src={dosArenaAssets.hero.background}
      />
      <div className="absolute inset-0 tactical-grid opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(183,255,0,0.42),transparent_30rem),linear-gradient(180deg,rgba(8,12,18,0.18),rgba(8,12,18,0.8))]" />

      <div className="absolute left-1/2 bottom-[13%] z-20 h-20 w-[62%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(183,255,0,0.74),rgba(9,13,20,0.86)_50%,transparent_73%)] blur-sm" />
      <div className="absolute left-1/2 bottom-[15%] z-30 h-8 w-[46%] -translate-x-1/2 rounded-[50%] border border-lime-200/70 bg-slate-950/85 shadow-[0_0_50px_rgba(183,255,0,0.46)]" />
      <div className="absolute left-1/2 bottom-[9%] z-20 h-24 w-[55%] -translate-x-1/2 rounded-[50%] bg-cyan-200/20 blur-2xl" />

      <Image
        alt="BGMI classic soldier"
        className="absolute bottom-[10%] left-[13%] z-20 h-auto w-[31%] max-w-[250px] object-contain drop-shadow-2xl lg:left-[16%] lg:w-[27%]"
        height={620}
        priority
        sizes="(max-width: 768px) 31vw, 250px"
        src={dosArenaAssets.hero.bgmiCharacter}
        width={360}
      />
      <Image
        alt="Free Fire Chrono character"
        className="absolute bottom-[9%] right-[12%] z-20 h-auto w-[30%] max-w-[240px] object-contain drop-shadow-2xl lg:right-[14%] lg:w-[26%]"
        height={620}
        priority
        sizes="(max-width: 768px) 30vw, 240px"
        src={dosArenaAssets.hero.freeFireCharacter}
        width={340}
      />

      <motion.div
        animate={reducedMotion ? undefined : { rotateY: [0, -3, 3, 0], y: [0, -6, 0] }}
        className="absolute left-1/2 top-[16%] z-40 w-[42%] max-w-[320px] -translate-x-1/2 lg:w-[39%]"
        transition={{ duration: 7, ease: "easeInOut", repeat: Infinity }}
      >
        <Image
          alt="DOS Arena championship trophy"
          className="h-auto w-full object-contain drop-shadow-2xl"
          height={720}
          priority
          sizes="(max-width: 768px) 42vw, 320px"
          src={dosArenaAssets.hero.trophy}
          width={460}
        />
      </motion.div>

      <div className="hidden lg:block">
        <LiveTournamentCard
          animationDelay={0.2}
          className={`absolute left-5 top-8 z-50 w-[196px] ${desktopCardClass}`}
          compact
        />
        <FairPlayCard
          animationDelay={1.9}
          className={`absolute right-5 top-7 z-50 w-[194px] ${desktopCardClass}`}
          compact
        />
        <PrizePoolCard
          animationDelay={0.7}
          className={`absolute right-4 top-[164px] z-50 w-[204px] ${desktopCardClass}`}
          compact
        />
        <RegisteredTeamsCard
          animationDelay={1.1}
          className={`absolute bottom-[120px] left-5 z-50 w-[206px] ${desktopCardClass}`}
          compact
        />
        <MatchCountdownCard
          animationDelay={1.4}
          className={`absolute right-5 top-[326px] z-50 w-[212px] ${desktopCardClass}`}
          compact
        />
        <PlayerRankCard
          animationDelay={2.2}
          className={`absolute bottom-6 left-1/2 z-50 w-[196px] -translate-x-1/2 ${desktopCardClass}`}
          compact
        />
        <UpcomingMatchRoomCard
          animationDelay={0.9}
          className={`absolute bottom-6 right-5 z-50 w-[235px] ${desktopCardClass}`}
          compact
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-50 flex gap-3 overflow-x-auto bg-[linear-gradient(180deg,transparent,rgba(8,12,18,0.8))] px-4 pb-4 pt-16 lg:hidden">
        <LiveTournamentCard compact mobileVariant />
        <PrizePoolCard compact mobileVariant />
        <RegisteredTeamsCard compact mobileVariant />
        <MatchCountdownCard compact mobileVariant />
        <FairPlayCard compact mobileVariant />
        <PlayerRankCard compact mobileVariant />
        <UpcomingMatchRoomCard compact mobileVariant />
      </div>
    </div>
  );
}
