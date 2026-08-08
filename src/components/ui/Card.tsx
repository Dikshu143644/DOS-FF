import * as React from "react";
import { cn } from "@/lib/utils";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  as?: "div" | "article" | "section";
};

export function Card({ as: Element = "div", className, ...props }: CardProps) {
  return (
    <Element
      className={cn(
        "rounded-card border border-[var(--border-soft)] bg-white shadow-card",
        className
      )}
      {...props}
    />
  );
}
