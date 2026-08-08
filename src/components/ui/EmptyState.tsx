import { Inbox } from "lucide-react";
import { Card } from "@/components/ui/Card";

type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <Card className="grid place-items-center p-10 text-center">
      <Inbox aria-hidden className="mb-4 h-10 w-10 text-textMuted" />
      <h3 className="section-heading text-2xl">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-textSecondary">{description}</p>
    </Card>
  );
}
