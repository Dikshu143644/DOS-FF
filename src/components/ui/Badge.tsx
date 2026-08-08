import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "lime" | "blue" | "red" | "amber" | "slate" | "purple" | "green";
};

const toneStyles: Record<NonNullable<BadgeProps["tone"]>, string> = {
  lime: "bg-accent text-textPrimary",
  blue: "bg-blue-100 text-blue-700",
  red: "bg-red-100 text-red-700",
  amber: "bg-amber-100 text-amber-700",
  slate: "bg-slate-100 text-slate-700",
  purple: "bg-violet-100 text-violet-700",
  green: "bg-emerald-100 text-emerald-700"
};

export function Badge({ className, tone = "slate", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold uppercase leading-none",
        toneStyles[tone],
        className
      )}
      {...props}
    />
  );
}
