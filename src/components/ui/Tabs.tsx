"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type TabItem = {
  id: string;
  label: string;
  content: React.ReactNode;
};

type TabsProps = {
  items: TabItem[];
  defaultId?: string;
  className?: string;
};

export function Tabs({ items, defaultId, className }: TabsProps) {
  const firstId = items[0]?.id ?? "";
  const [activeId, setActiveId] = React.useState(defaultId ?? firstId);
  const baseId = React.useId();
  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  if (!activeItem) {
    return null;
  }

  return (
    <div className={className}>
      <div className="flex gap-2 overflow-x-auto rounded-full border border-[var(--border-soft)] bg-white/70 p-1">
        {items.map((item) => (
          <button
            aria-controls={`${baseId}-${item.id}-panel`}
            aria-selected={activeId === item.id}
            className={cn(
              "min-h-10 whitespace-nowrap rounded-full px-4 text-sm font-extrabold text-textSecondary transition",
              activeId === item.id && "bg-textPrimary text-white shadow-card"
            )}
            id={`${baseId}-${item.id}-tab`}
            key={item.id}
            onClick={() => setActiveId(item.id)}
            role="tab"
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        aria-labelledby={`${baseId}-${activeItem.id}-tab`}
        className="mt-6"
        id={`${baseId}-${activeItem.id}-panel`}
        role="tabpanel"
      >
        {activeItem.content}
      </div>
    </div>
  );
}
