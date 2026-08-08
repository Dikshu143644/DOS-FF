"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";

export type HeroCardProps = {
  className?: string;
  loading?: boolean;
  animationDelay?: number;
  mobileVariant?: boolean;
  compact?: boolean;
};

type HeroCardFrameProps = HeroCardProps & {
  children: ReactNode;
  tone?: "light" | "dark" | "green";
};

export function HeroCardFrame({
  children,
  className,
  loading,
  animationDelay = 0,
  mobileVariant,
  compact,
  tone = "light"
}: HeroCardFrameProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={
        reducedMotion
          ? undefined
          : {
              y: [0, -8, 0]
            }
      }
      className={cn(mobileVariant && "min-w-[230px]", className)}
      transition={{
        duration: 6,
        ease: "easeInOut",
        repeat: Infinity,
        delay: animationDelay
      }}
    >
      <GlassCard
        className={cn(
          "min-w-[210px]",
          compact ? "rounded-card p-4" : "rounded-hero p-5"
        )}
        loading={loading}
        tone={tone}
      >
        {children}
      </GlassCard>
    </motion.div>
  );
}
