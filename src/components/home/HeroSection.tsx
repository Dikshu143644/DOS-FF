import { HeroCopy } from "@/components/home/HeroCopy";
import { HeroScene } from "@/components/home/HeroScene";
import { PageContainer } from "@/components/layout/PageContainer";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_22%,rgba(183,255,0,0.22),transparent_28rem),radial-gradient(circle_at_24%_20%,rgba(59,130,246,0.12),transparent_26rem)]" />
      <PageContainer className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr]">
        <HeroCopy />
        <HeroScene />
      </PageContainer>
    </section>
  );
}
