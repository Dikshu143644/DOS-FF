import Image from "next/image";
import Link from "next/link";
import { LogIn } from "lucide-react";
import { dosArenaAssets } from "@/data/assets";
import { mainNavigation } from "@/data/navigation";
import { Button } from "@/components/ui/Button";
import { NavigationLink } from "@/components/layout/NavigationLink";
import { PrimaryNavButton } from "@/components/layout/PrimaryNavButton";
import { cn } from "@/lib/utils";

type DesktopHeaderProps = {
  isScrolled: boolean;
};

export function DesktopHeader({ isScrolled }: DesktopHeaderProps) {
  return (
    <div
      className={cn(
        "mx-auto hidden max-w-page items-center justify-between gap-4 rounded-full border px-4 py-3 transition-all duration-300 lg:flex",
        isScrolled
          ? "border-[var(--border-soft)] bg-white/90 shadow-floating backdrop-blur-2xl"
          : "border-white/70 bg-white/60 shadow-card backdrop-blur-2xl"
      )}
    >
      <Link aria-label="DOS Arena home" className="flex items-center" href="/">
        <Image
          alt="DOS Arena"
          className="h-auto w-[150px]"
          height={52}
          priority
          src={dosArenaAssets.brand.logo}
          width={150}
        />
      </Link>
      <nav aria-label="Primary navigation" className="flex items-center gap-1">
        {mainNavigation.map((item) => (
          <NavigationLink href={item.href} key={item.href} label={item.label} />
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <Button href="/auth" icon={<LogIn aria-hidden className="h-4 w-4" />} size="sm" variant="ghost">
          Login
        </Button>
        <PrimaryNavButton />
      </div>
    </div>
  );
}
