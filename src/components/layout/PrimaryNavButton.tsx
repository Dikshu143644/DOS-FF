import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PrimaryNavButton() {
  return <Button href="/auth" icon={<ArrowRight aria-hidden className="h-4 w-4" />}>Join Now</Button>;
}
