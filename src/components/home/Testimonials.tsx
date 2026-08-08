import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function Testimonials() {
  return (
    <section className="section-spacing bg-white/40">
      <PageContainer>
        <MotionReveal>
          <SectionHeader
            align="center"
            eyebrow="Player testimonials"
            title="Trusted by competitors and organizers."
          />
        </MotionReveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <MotionReveal delay={index * 0.08} key={testimonial.name}>
              <Card className="h-full p-6">
                <Quote aria-hidden className="mb-5 h-7 w-7 text-accent" />
                <p className="text-sm leading-7 text-textSecondary">{testimonial.quote}</p>
                <div className="mt-6 border-t border-[var(--border-soft)] pt-4">
                  <p className="font-extrabold text-textPrimary">{testimonial.name}</p>
                  <p className="text-xs font-bold uppercase text-textMuted">{testimonial.role}</p>
                </div>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
