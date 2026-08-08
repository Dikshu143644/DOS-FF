import { BracketPreview } from "@/components/home/BracketPreview";
import { FairPlayPreview } from "@/components/home/FairPlayPreview";
import { FeaturedTournaments } from "@/components/home/FeaturedTournaments";
import { FinalCTA } from "@/components/home/FinalCTA";
import { GameCategoryCards } from "@/components/home/GameCategoryCards";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { LiveMatchTracker } from "@/components/home/LiveMatchTracker";
import { PrizePayout } from "@/components/home/PrizePayout";
import { RewardsCarousel } from "@/components/home/RewardsCarousel";
import { Testimonials } from "@/components/home/Testimonials";
import { TopTeamsLeaderboard } from "@/components/home/TopTeamsLeaderboard";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedTournaments />
      <LiveMatchTracker />
      <HowItWorks />
      <FairPlayPreview />
      <BracketPreview />
      <GameCategoryCards />
      <TopTeamsLeaderboard />
      <PrizePayout />
      <RewardsCarousel />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
