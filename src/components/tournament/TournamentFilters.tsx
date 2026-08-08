"use client";

import * as React from "react";
import { Filter, Grid2X2, List, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { cn } from "@/lib/utils";

const selectGroups = [
  { label: "Game", options: ["All games", "BGMI", "Free Fire"] },
  { label: "Mode", options: ["All modes", "Squad", "Duo", "Solo", "Clash Squad"] },
  { label: "Team size", options: ["Any size", "1", "2", "4"] },
  { label: "Entry type", options: ["Any entry", "Free", "Paid"] },
  { label: "Date", options: ["Any date", "Today", "This week", "This month"] },
  { label: "Region", options: ["India", "South Asia", "Global"] },
  { label: "Registration", options: ["Any state", "Open", "Starting soon", "Completed"] }
];

function FilterFields() {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      <label className="md:col-span-2 xl:col-span-4">
        <span className="mb-2 block text-xs font-extrabold uppercase text-textMuted">Search</span>
        <span className="relative block">
          <Search aria-hidden className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-textMuted" />
          <input
            className="min-h-12 w-full rounded-field border border-[var(--border-soft)] bg-white px-10 text-sm outline-none focus:border-textPrimary"
            placeholder="Search tournaments, organizers or maps"
            type="search"
          />
        </span>
      </label>
      {selectGroups.map((group) => (
        <label key={group.label}>
          <span className="mb-2 block text-xs font-extrabold uppercase text-textMuted">
            {group.label}
          </span>
          <select className="min-h-12 w-full rounded-field border border-[var(--border-soft)] bg-white px-3 text-sm font-bold text-textPrimary outline-none focus:border-textPrimary">
            {group.options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}

export function TournamentFilters() {
  const [open, setOpen] = React.useState(false);
  const [view, setView] = React.useState<"grid" | "list">("grid");

  return (
    <div className="rounded-hero border border-[var(--border-soft)] bg-white/80 p-4 shadow-card">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-sm font-extrabold uppercase text-textMuted">Filters</h2>
        <div className="flex items-center gap-2">
          <button
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            className={cn(
              "grid h-11 w-11 place-items-center rounded-full border border-[var(--border-soft)]",
              view === "grid" && "bg-textPrimary text-white"
            )}
            onClick={() => setView("grid")}
            type="button"
          >
            <Grid2X2 aria-hidden className="h-4 w-4" />
          </button>
          <button
            aria-label="List view"
            aria-pressed={view === "list"}
            className={cn(
              "grid h-11 w-11 place-items-center rounded-full border border-[var(--border-soft)]",
              view === "list" && "bg-textPrimary text-white"
            )}
            onClick={() => setView("list")}
            type="button"
          >
            <List aria-hidden className="h-4 w-4" />
          </button>
          <Button
            className="md:hidden"
            icon={<Filter aria-hidden className="h-4 w-4" />}
            onClick={() => setOpen(true)}
            variant="secondary"
          >
            Filter
          </Button>
        </div>
      </div>
      <div className="hidden md:block">
        <FilterFields />
      </div>
      <Drawer onClose={() => setOpen(false)} open={open} side="bottom" title="Tournament filters">
        <FilterFields />
        <Button className="mt-5 w-full" onClick={() => setOpen(false)}>
          Apply Filters
        </Button>
      </Drawer>
    </div>
  );
}
