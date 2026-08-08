import { AvatarGroup } from "@/components/ui/AvatarGroup";
import { Badge } from "@/components/ui/Badge";

export function SocialProof() {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <AvatarGroup labels={["Team Alpha", "Team Vortex", "Team Origin"]} />
      <div>
        <p className="font-numeric text-xl font-extrabold tabular-nums">85K+</p>
        <p className="text-xs font-bold uppercase text-textMuted">Players Competing</p>
      </div>
      <div className="flex gap-2">
        <Badge tone="green">BGMI</Badge>
        <Badge tone="amber">Free Fire</Badge>
      </div>
    </div>
  );
}
