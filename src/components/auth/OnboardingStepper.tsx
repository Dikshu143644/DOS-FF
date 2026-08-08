import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Login", "Verify", "Profile", "Guardian", "Games", "UID", "Complete"];

export function OnboardingStepper({ activeIndex = 0 }: { activeIndex?: number }) {
  return (
    <ol className="flex gap-2 overflow-x-auto pb-2" aria-label="Onboarding progress">
      {steps.map((step, index) => {
        const active = index === activeIndex;
        const complete = index < activeIndex;

        return (
          <li
            className={cn(
              "flex min-w-fit items-center gap-2 rounded-full border px-3 py-2 text-xs font-extrabold uppercase",
              active && "border-accent bg-accent text-textPrimary",
              complete && "border-emerald-200 bg-emerald-50 text-emerald-700",
              !active && !complete && "border-[var(--border-soft)] bg-white text-textMuted"
            )}
            key={step}
          >
            {complete ? <CheckCircle2 aria-hidden className="h-3.5 w-3.5" /> : null}
            <span>{index + 1}. {step}</span>
          </li>
        );
      })}
    </ol>
  );
}
