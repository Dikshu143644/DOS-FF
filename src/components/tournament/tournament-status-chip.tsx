import type { TournamentStatus } from "@/data/tournaments";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function TournamentStatusChip({ status }: { status: TournamentStatus }) {
  return <StatusBadge status={status} />;
}
