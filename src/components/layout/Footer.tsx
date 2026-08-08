import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { dosArenaAssets } from "@/data/assets";
import { footerNavigation } from "@/data/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer className="pb-28 pt-12 md:pb-12">
      <PageContainer>
        <div className="dark-glass overflow-hidden rounded-hero p-6 md:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
            <div>
              <Image
                alt="DOS Arena"
                className="mb-6 h-auto w-[178px] rounded-xl bg-white/90 p-2"
                height={64}
                src={dosArenaAssets.brand.logo}
                width={178}
              />
              <h2 className="section-heading text-3xl text-white md:text-4xl">
                COMPETE. PROVE. DOMINATE.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
                Secure tournaments. Verified results. Human-reviewed fair play.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/tournaments" icon={<ArrowUpRight aria-hidden className="h-4 w-4" />}>
                  Explore Tournaments
                </Button>
                <Button href="/fair-play" variant="secondary">
                  Fair Play
                </Button>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-extrabold uppercase text-accent">Platform</h3>
              <div className="grid gap-3">
                {footerNavigation.platform.map((item) => (
                  <Link className="text-sm text-slate-300 hover:text-white" href={item.href} key={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-extrabold uppercase text-accent">Trust</h3>
              <div className="grid gap-3">
                {footerNavigation.trust.map((item) => (
                  <Link className="text-sm text-slate-300 hover:text-white" href={item.href} key={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-hero border border-white/10 bg-white/10 p-5">
              <ShieldCheck aria-hidden className="mb-4 h-7 w-7 text-accent" />
              <p className="text-sm font-bold leading-6 text-white">
                AI cannot ban players. Permanent bans and disqualifications require two distinct human signatures.
              </p>
            </div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-5 text-xs text-slate-400">
            DOS Arena platform prototype. Browser time is display-only; server time is authoritative.
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
