"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";
import { NavigationLink } from "@/components/layout/NavigationLink";
import { mainNavigation } from "@/data/navigation";

type MobileNavigationDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNavigationDrawer({ open, onClose }: MobileNavigationDrawerProps) {
  return (
    <Drawer onClose={onClose} open={open} title="DOS Arena Menu">
      <nav aria-label="Mobile navigation" className="grid gap-2">
        <NavigationLink href="/" label="Home" onClick={onClose} />
        {mainNavigation.map((item) => (
          <NavigationLink
            href={item.href}
            key={item.href}
            label={item.label}
            onClick={onClose}
          />
        ))}
        <NavigationLink href="/dashboard" label="Dashboard" onClick={onClose} />
        <NavigationLink href="/integrity" label="Integrity" onClick={onClose} />
      </nav>
      <div className="mt-6 rounded-hero bg-slate-950 p-5 text-white">
        <ShieldCheck aria-hidden className="mb-3 h-6 w-6 text-accent" />
        <p className="text-sm font-bold">
          AI provides advisory signals only. Human reviewers make final decisions.
        </p>
      </div>
      <div className="mt-6 grid gap-3">
        <Button href="/auth" onClick={onClose}>
          Join Now
        </Button>
        <Button href="/auth" onClick={onClose} variant="secondary">
          Login
        </Button>
      </div>
      <Link
        className="mt-6 block text-sm font-bold text-textSecondary"
        href="/help"
        onClick={onClose}
      >
        Help and support
      </Link>
    </Drawer>
  );
}
