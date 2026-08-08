import * as React from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = React.HTMLAttributes<HTMLDivElement> & {
  tone?: "light" | "dark" | "green";
  loading?: boolean;
};

export function GlassCard({
  className,
  tone = "light",
  loading,
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-hero border p-5 shadow-card backdrop-blur-2xl",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(135deg,rgba(255,255,255,0.7),transparent_38%,rgba(183,255,0,0.16))]",
        tone === "light" &&
          "border-[var(--border-glass)] bg-white/70 text-textPrimary",
        tone === "dark" && "dark-glass",
        tone === "green" &&
          "border-lime-200/80 bg-[linear-gradient(145deg,rgba(253,255,245,0.9),rgba(236,255,208,0.56))]",
        loading && "animate-pulse",
        className
      )}
      {...props}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
