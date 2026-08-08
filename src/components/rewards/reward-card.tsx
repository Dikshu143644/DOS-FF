import Image from "next/image";
import type { Reward } from "@/data/rewards";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

type RewardCardProps = {
  reward: Reward;
  className?: string;
};

export function RewardCard({ reward, className }: RewardCardProps) {
  return (
    <article
      className={cn(
        "min-w-[280px] rounded-hero border border-[var(--border-soft)] bg-white p-4 shadow-card",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-slate-200">
        <Image
          alt={reward.title}
          className={cn(
            reward.fit === "contain"
              ? "object-contain p-6 drop-shadow-2xl"
              : "object-cover"
          )}
          fill
          sizes="(max-width: 768px) 80vw, 320px"
          src={reward.imageSrc}
        />
        {reward.fit === "contain" ? (
          <div className="absolute bottom-4 left-1/2 h-4 w-3/5 -translate-x-1/2 rounded-full bg-slate-950/20 blur-md" />
        ) : null}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold uppercase text-textMuted">{reward.category}</p>
          <h3 className="mt-1 text-lg font-extrabold text-textPrimary">{reward.title}</h3>
        </div>
        <Badge tone={reward.rarity === "Legendary" ? "lime" : reward.rarity === "Epic" ? "purple" : "blue"}>
          {reward.rarity}
        </Badge>
      </div>
      <p className="mt-3 text-sm leading-6 text-textSecondary">{reward.description}</p>
    </article>
  );
}
