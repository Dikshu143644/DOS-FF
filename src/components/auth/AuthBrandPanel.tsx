import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { dosArenaAssets } from "@/data/assets";
import { Badge } from "@/components/ui/Badge";

export function AuthBrandPanel() {
  return (
    <section className="relative min-h-[640px] overflow-hidden rounded-[32px] bg-slate-950 p-8 text-white shadow-floating lg:min-h-[760px]">
      <Image
        alt="DOS Arena authentication battleground"
        className="object-cover opacity-58"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 50vw"
        src={dosArenaAssets.hero.background}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,18,0.54),rgba(8,12,18,0.96))]" />
      <Image
        alt="DOS Arena trophy"
        className="absolute bottom-16 right-8 z-10 h-auto w-[44%] max-w-[310px] object-contain drop-shadow-2xl"
        height={620}
        priority
        sizes="310px"
        src={dosArenaAssets.hero.trophy}
        width={420}
      />
      <Image
        alt="BGMI classic soldier"
        className="absolute bottom-0 left-2 z-10 h-[48%] w-auto object-contain drop-shadow-2xl"
        height={560}
        sizes="240px"
        src={dosArenaAssets.hero.bgmiCharacter}
        width={320}
      />
      <div className="relative z-20 max-w-lg">
        <Badge tone="lime">Secure identity</Badge>
        <h1 className="display-heading mt-6 text-5xl md:text-7xl">
          YOUR ARENA.
          <br />
          YOUR IDENTITY.
          <br />
          YOUR LEGACY.
        </h1>
        <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">
          OIDC secure login keeps credentials with trusted providers while DOS Arena
          protects tournament identity, UID verification and player safety signals.
        </p>
      </div>
      <div className="absolute bottom-8 left-8 right-8 z-20 grid gap-3 md:grid-cols-3">
        {["Enterprise-grade security", "OIDC secure login", "Player protection"].map((item) => (
          <div className="rounded-card border border-white/10 bg-white/10 p-4 backdrop-blur-xl" key={item}>
            <ShieldCheck aria-hidden className="mb-2 h-5 w-5 text-accent" />
            <p className="text-xs font-extrabold uppercase text-white">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
