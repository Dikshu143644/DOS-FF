"use client";

import * as React from "react";
import { DesktopHeader } from "@/components/layout/DesktopHeader";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { MobileNavigationDrawer } from "@/components/layout/MobileNavigationDrawer";

export function Header() {
  const [open, setOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-0">
      <DesktopHeader isScrolled={isScrolled} />
      <MobileHeader onMenu={() => setOpen(true)} />
      <MobileNavigationDrawer onClose={() => setOpen(false)} open={open} />
    </header>
  );
}
