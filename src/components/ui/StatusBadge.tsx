import { CheckCircle2, Circle, Clock3, ShieldAlert, Timer, XCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

type Status =
  | "LIVE"
  | "UPCOMING"
  | "REGISTRATION_OPEN"
  | "COMPLETED"
  | "STARTING_SOON"
  | "REVIEW"
  | "LOCKED"
  | "CANCELLED";

const statusCopy: Record<
  Status,
  {
    label: string;
    tone: "lime" | "blue" | "red" | "amber" | "slate" | "purple" | "green";
    icon: LucideIcon;
  }
> = {
  LIVE: { label: "Live", tone: "red", icon: Circle },
  UPCOMING: { label: "Upcoming", tone: "blue", icon: Clock3 },
  REGISTRATION_OPEN: { label: "Registration Open", tone: "lime", icon: CheckCircle2 },
  COMPLETED: { label: "Completed", tone: "green", icon: CheckCircle2 },
  STARTING_SOON: { label: "Starting Soon", tone: "amber", icon: Timer },
  REVIEW: { label: "Human Review", tone: "purple", icon: ShieldAlert },
  LOCKED: { label: "Locked", tone: "slate", icon: XCircle },
  CANCELLED: { label: "Cancelled", tone: "slate", icon: XCircle }
};

export function StatusBadge({ status }: { status: Status }) {
  const item = statusCopy[status];
  const Icon = item.icon;

  return (
    <Badge tone={item.tone}>
      <Icon aria-hidden className="h-3.5 w-3.5" />
      <span>{item.label}</span>
    </Badge>
  );
}
