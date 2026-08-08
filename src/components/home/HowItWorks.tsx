import { Award, ClipboardCheck, Swords } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";

const steps = [
  {
    title: "Register",
    description: "Create a DOS Arena profile, verify your game UID and lock your roster.",
    icon: ClipboardCheck
  },
  {
    title: "Compete",
    description: "Check in, wait for server-authoritative match-room release and play.",
    icon: Swords
  },
  {
    title: "Climb & Win",
    description: "Submit required evidence, resolve disputes and climb the leaderboard.",
    icon: Award
  }
];

export function HowItWorks() {
  return (
    <section className="section-spacing" id="how-it-works">
      <PageContainer>
        <MotionReveal>
          <SectionHeader
            align="center"
            eyebrow="How DOS Arena works"
            title="Three steps from roster to results."
            description="The flow is built for competitive clarity: verified identities, controlled rooms and audited outcomes."
          />
        </MotionReveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <MotionReveal delay={index * 0.08} key={step.title}>
                <Card className="h-full p-6">
                  <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-accent text-textPrimary shadow-card">
                    <Icon aria-hidden className="h-7 w-7" />
                  </span>
                  <p className="font-numeric text-sm font-extrabold text-textMuted tabular-nums">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-textPrimary">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-textSecondary">{step.description}</p>
                </Card>
              </MotionReveal>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
