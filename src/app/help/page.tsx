import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { RouteHero } from "@/components/pages/RouteHero";
import { Accordion } from "@/components/ui/Accordion";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Help"
};

const helpItems = [
  {
    id: "room",
    title: "When are match-room credentials released?",
    content: "Credentials are released by server-authoritative time. Browser time is display-only."
  },
  {
    id: "ai",
    title: "Can AI ban or disqualify me?",
    content: "No. AI provides advisory signals only. Human reviewers make final decisions."
  },
  {
    id: "payment",
    title: "Does DOS Arena store payment-card details?",
    content: "Payment-card details are handled by the payment provider."
  },
  {
    id: "appeal",
    title: "How do appeals work?",
    content: "Appeals preserve evidence and are reviewed by human reviewers with an audit trail."
  }
];

export default function HelpPage() {
  return (
    <>
      <RouteHero
        eyebrow="Help center"
        title="Fast answers for competitive moments."
        description="Find room-release, evidence, payment and appeal guidance without leaving the platform."
      />
      <PageContainer className="section-spacing">
        <Card className="mx-auto max-w-3xl p-5">
          <Accordion defaultOpenId="room" items={helpItems} />
        </Card>
      </PageContainer>
    </>
  );
}
