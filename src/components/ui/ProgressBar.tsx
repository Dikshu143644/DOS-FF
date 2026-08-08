import { cn } from "@/lib/utils";

type ProgressBarProps = {
  value: number;
  label?: string;
  className?: string;
};

export function ProgressBar({ value, label, className }: ProgressBarProps) {
  const normalized = Math.min(Math.max(value, 0), 100);

  return (
    <div className={className}>
      {label ? (
        <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase text-textSecondary">
          <span>{label}</span>
          <span>{normalized}%</span>
        </div>
      ) : null}
      <div
        aria-label={label ?? "Progress"}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={normalized}
        className={cn("h-2 rounded-full bg-slate-200", className)}
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-accent shadow-[0_0_18px_rgba(183,255,0,0.45)]"
          style={{ width: `${normalized}%` }}
        />
      </div>
    </div>
  );
}
