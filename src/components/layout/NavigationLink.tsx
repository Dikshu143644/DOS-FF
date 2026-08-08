"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavigationLinkProps = {
  href: string;
  label: string;
  onClick?: () => void;
};

export function NavigationLink({ href, label, onClick }: NavigationLinkProps) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]);

  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full px-3 py-2 text-sm font-bold text-textSecondary transition hover:bg-white/70 hover:text-textPrimary",
        active && "bg-white text-textPrimary shadow-sm"
      )}
      href={href}
      onClick={onClick}
    >
      {label}
    </Link>
  );
}
