"use client";

import Image from "next/image";
import Link from "next/link";
import { Bell, Menu } from "lucide-react";
import { dosArenaAssets } from "@/data/assets";

type MobileHeaderProps = {
  onMenu: () => void;
};

export function MobileHeader({ onMenu }: MobileHeaderProps) {
  return (
    <div className="page-shell flex min-h-16 items-center justify-between rounded-full border border-white/70 bg-white/80 px-3 shadow-card backdrop-blur-2xl lg:hidden">
      <Link aria-label="DOS Arena home" href="/">
        <Image
          alt="DOS Arena"
          className="h-auto w-[126px]"
          height={42}
          priority
          src={dosArenaAssets.brand.logo}
          width={126}
        />
      </Link>
      <div className="flex items-center gap-2">
        <Link
          aria-label="Notifications"
          className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-soft)] bg-white"
          href="/dashboard"
        >
          <Bell aria-hidden className="h-5 w-5" />
        </Link>
        <button
          aria-label="Open menu"
          className="grid h-11 w-11 place-items-center rounded-full bg-textPrimary text-white"
          onClick={onMenu}
          type="button"
        >
          <Menu aria-hidden className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
