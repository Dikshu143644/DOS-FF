import Image from "next/image";
import { dosArenaAssets } from "@/data/assets";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";

const categories = [
  {
    title: "BGMI",
    description: "Squad, duo and rush events with Erangel-first tournament operations.",
    character: dosArenaAssets.characters.bgmi.classicSoldier,
    map: dosArenaAssets.maps.erangel
  },
  {
    title: "Free Fire",
    description: "Fast mobile brackets, Bermuda rooms and verified clash-squad results.",
    character: dosArenaAssets.characters.freeFire.chrono,
    map: dosArenaAssets.maps.bermuda
  }
];

export function GameCategoryCards() {
  return (
    <section className="section-spacing bg-white/40">
      <PageContainer>
        <MotionReveal>
          <SectionHeader
            eyebrow="Game categories"
            title="BGMI and Free Fire events built from replaceable assets."
            description="Supplied characters and maps stay independent, preserving transparency and aspect ratio."
          />
        </MotionReveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {categories.map((category, index) => (
            <MotionReveal delay={index * 0.08} key={category.title}>
              <Card className="relative min-h-[380px] overflow-hidden p-6">
                <Image
                  alt={`${category.title} map`}
                  className="object-cover opacity-45"
                  fill
                  sizes="(max-width: 1024px) 100vw, 690px"
                  src={category.map}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white/20" />
                <div className="relative z-10 max-w-sm">
                  <h3 className="section-heading text-5xl">{category.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-textSecondary">{category.description}</p>
                  <Button className="mt-6" href="/tournaments" variant="dark">
                    View Events
                  </Button>
                </div>
                <Image
                  alt={`${category.title} character`}
                  className="absolute bottom-0 right-2 z-10 h-[82%] w-auto object-contain drop-shadow-2xl"
                  height={520}
                  sizes="280px"
                  src={category.character}
                  width={300}
                />
              </Card>
            </MotionReveal>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
