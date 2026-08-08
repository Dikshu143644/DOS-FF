"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Home, Trophy, UserCircle2, Users } from "lucide-react";
import { bottomNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

const icons = {
  Home,
  Tournaments: Trophy,
  Leaderboard: BarChart3,
  Teams: Users,
  Profile: UserCircle2
};

export function MobileBottomNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-5 rounded-full border border-white/70 bg-white/90 p-1 shadow-floating backdrop-blur-2xl md:hidden"
    >
      {bottomNavigation.map((item) => {
        const Icon = icons[item.label as keyof typeof icons] ?? Home;
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <Link
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-extrabold text-textMuted",
              active && "bg-textPrimary text-white"
            )}
            href={item.href}
            key={item.href}
          >
            <Icon aria-hidden className="h-4 w-4" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
