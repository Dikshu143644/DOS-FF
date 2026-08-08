import type { Reward } from "@/data/rewards";
import { RewardCard } from "@/components/rewards/reward-card";

export function WeaponSkinCard({ reward }: { reward: Reward }) {
  return <RewardCard reward={reward} />;
}
