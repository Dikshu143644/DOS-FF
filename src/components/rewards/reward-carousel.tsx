import { rewards } from "@/data/rewards";
import { RewardCard } from "@/components/rewards/reward-card";

export function RewardCarousel() {
  return (
    <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
      {rewards.map((reward) => (
        <RewardCard className="lg:min-w-0" key={reward.id} reward={reward} />
      ))}
    </div>
  );
}
