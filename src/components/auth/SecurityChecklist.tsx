import { LockKeyhole, ShieldCheck, UserCheck } from "lucide-react";

const items = [
  { title: "Enterprise-grade security", icon: ShieldCheck },
  { title: "OIDC secure login", icon: LockKeyhole },
  { title: "Player protection", icon: UserCheck }
];

export function SecurityChecklist() {
  return (
    <div className="grid gap-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div className="flex items-center gap-3 rounded-card bg-slate-50 p-3" key={item.title}>
            <Icon aria-hidden className="h-5 w-5 text-textPrimary" />
            <span className="text-sm font-extrabold text-textPrimary">{item.title}</span>
          </div>
        );
      })}
    </div>
  );
}
