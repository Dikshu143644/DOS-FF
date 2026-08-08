import { cn } from "@/lib/utils";

type AvatarGroupProps = {
  labels: string[];
  className?: string;
};

export function AvatarGroup({ labels, className }: AvatarGroupProps) {
  return (
    <div className={cn("flex -space-x-3", className)} aria-label="Player avatars">
      {labels.map((label, index) => (
        <div
          aria-label={label}
          className="grid h-10 w-10 place-items-center rounded-full border-2 border-white bg-slate-900 text-xs font-extrabold text-accent shadow-card"
          key={label}
          style={{ zIndex: labels.length - index }}
          title={label}
        >
          {label
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)}
        </div>
      ))}
    </div>
  );
}
