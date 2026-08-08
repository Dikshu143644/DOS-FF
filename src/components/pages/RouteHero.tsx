import type { ReactNode } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

type RouteHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  className?: string;
};

export function RouteHero({
  eyebrow,
  title,
  description,
  children,
  className
}: RouteHeroProps) {
  return (
    <section className={cn("pt-28", className)}>
      <PageContainer>
        <div className="relative overflow-hidden rounded-[32px] border border-white/70 bg-white/75 p-6 shadow-card backdrop-blur-2xl md:p-10">
          <div className="absolute inset-0 -z-10 tactical-grid opacity-45" />
          <Badge tone="lime">{eyebrow}</Badge>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <h1 className="display-heading text-5xl text-textPrimary md:text-7xl">
                {title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-textSecondary">
                {description}
              </p>
            </div>
            {children ? <div>{children}</div> : null}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
