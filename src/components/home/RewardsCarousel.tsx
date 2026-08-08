import { PageContainer } from "@/components/layout/PageContainer";
import { RewardCarousel } from "@/components/rewards/reward-carousel";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function RewardsCarousel() {
  return (
    <section className="section-spacing">
      <PageContainer>
        <MotionReveal>
          <SectionHeader
            eyebrow="Exclusive rewards"
            title="Skins, outfits, vehicles and map access."
            description="Transparent PNG reward assets are never stretched or cropped."
          />
        </MotionReveal>
        <MotionReveal delay={0.1}>
          <div className="mt-10">
            <RewardCarousel />
          </div>
        </MotionReveal>
      </PageContainer>
    </section>
  );
}
