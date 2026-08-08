import { Apple, Gamepad2, Mail, MoreHorizontal } from "lucide-react";

const providers = [
  { label: "Google", icon: Mail },
  { label: "Discord", icon: Gamepad2 },
  { label: "Apple", icon: Apple },
  { label: "More", icon: MoreHorizontal }
];

export function ProviderButtons() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {providers.map((provider) => {
        const Icon = provider.icon;
        return (
          <button
            className="flex min-h-12 items-center justify-center gap-2 rounded-field border border-[var(--border-soft)] bg-white px-4 text-sm font-extrabold text-textPrimary shadow-sm transition hover:-translate-y-0.5 hover:shadow-card"
            key={provider.label}
            type="button"
          >
            <Icon aria-hidden className="h-4 w-4" />
            {provider.label}
          </button>
        );
      })}
    </div>
  );
}
