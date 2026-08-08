import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TournamentCarousel } from "@/components/tournament/tournament-carousel";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function FeaturedTournaments() {
  return (
    <section className="section-spacing">
      <PageContainer>
        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Featured tournaments"
              title="Verified drops, live brackets and high-stakes finals."
              description="Every card is assembled from real text, data, imagery and reusable tournament components."
            />
          </div>
        </MotionReveal>
        <MotionReveal delay={0.1}>
          <TournamentCarousel />
        </MotionReveal>
      </PageContainer>
    </section>
  );
}
