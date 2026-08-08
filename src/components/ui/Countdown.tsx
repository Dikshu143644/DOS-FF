import { cn } from "@/lib/utils";

type CountdownProps = {
  hours?: string;
  minutes?: string;
  seconds?: string;
  className?: string;
};

export function Countdown({
  hours = "02",
  minutes = "14",
  seconds = "36",
  className
}: CountdownProps) {
  const parts = [
    { label: "HRS", value: hours },
    { label: "MINS", value: minutes },
    { label: "SECS", value: seconds }
  ];

  return (
    <div className={cn("flex items-end justify-center gap-2 tabular-nums", className)}>
      {parts.map((part, index) => (
        <div className="flex items-end gap-2" key={part.label}>
          <div className="text-center">
            <div className="font-numeric text-3xl font-extrabold leading-none text-inherit">
              {part.value}
            </div>
            <div className="mt-1 text-[10px] font-bold uppercase text-textMuted">
              {part.label}
            </div>
          </div>
          {index < parts.length - 1 ? (
            <span className="mb-5 text-xl font-extrabold text-textMuted">:</span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
