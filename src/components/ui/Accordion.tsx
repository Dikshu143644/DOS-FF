"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type AccordionItem = {
  id: string;
  title: string;
  content: React.ReactNode;
};

type AccordionProps = {
  items: AccordionItem[];
  defaultOpenId?: string;
  className?: string;
};

export function Accordion({ items, defaultOpenId, className }: AccordionProps) {
  const [openId, setOpenId] = React.useState<string | undefined>(defaultOpenId);

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item) => {
        const open = openId === item.id;

        return (
          <div
            className="overflow-hidden rounded-card border border-[var(--border-soft)] bg-white/75"
            key={item.id}
          >
            <button
              aria-expanded={open}
              className="flex min-h-12 w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-extrabold text-textPrimary"
              onClick={() => setOpenId(open ? undefined : item.id)}
              type="button"
            >
              <span>{item.title}</span>
              <ChevronDown
                aria-hidden
                className={cn("h-4 w-4 transition", open && "rotate-180")}
              />
            </button>
            {open ? (
              <div className="border-t border-[var(--border-soft)] px-4 py-4 text-sm leading-6 text-textSecondary">
                {item.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
