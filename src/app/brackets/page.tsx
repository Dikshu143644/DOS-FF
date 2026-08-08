import type { Metadata } from "next";
import { BracketPreview } from "@/components/home/BracketPreview";
import { RouteHero } from "@/components/pages/RouteHero";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Brackets"
};

export default function BracketsPage() {
  return (
    <>
      <RouteHero
        eyebrow="Brackets"
        title="Every advance has a trail."
        description="Follow qualifier, semi-final and grand-final movement with server-authoritative round states."
      >
        <div className="flex flex-wrap gap-2">
          <Badge tone="lime">Live bracket</Badge>
          <Badge tone="blue">Evidence lock</Badge>
          <Badge tone="green">Verified result</Badge>
        </div>
      </RouteHero>
      <BracketPreview />
    </>
  );
}
