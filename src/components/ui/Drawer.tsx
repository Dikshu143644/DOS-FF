"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type DrawerProps = {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  side?: "left" | "right" | "bottom";
  className?: string;
};

export function Drawer({
  open,
  title,
  children,
  onClose,
  side = "right",
  className
}: DrawerProps) {
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Close drawer overlay"
        className="absolute inset-0 h-full w-full bg-slate-950/40 backdrop-blur-sm"
        onClick={onClose}
        type="button"
      />
      <aside
        aria-label={title}
        className={cn(
          "absolute bg-white p-5 shadow-floating",
          side === "right" && "right-0 top-0 h-full w-[min(88vw,380px)]",
          side === "left" && "left-0 top-0 h-full w-[min(88vw,380px)]",
          side === "bottom" &&
            "bottom-0 left-0 min-h-[52vh] w-full rounded-t-hero",
          className
        )}
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="section-heading text-2xl">{title}</h2>
          <button
            aria-label="Close drawer"
            className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-soft)]"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden className="h-5 w-5" />
          </button>
        </div>
        {children}
      </aside>
    </div>
  );
}
