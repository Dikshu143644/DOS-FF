import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

type OrganizerRowProps = {
  organizer: {
    name: string;
    verified: boolean;
    logoSrc: string;
  };
};

export function OrganizerRow({ organizer }: OrganizerRowProps) {
  return (
    <div className="flex items-center gap-3">
      <Image
        alt=""
        className="h-9 w-9 rounded-full bg-white object-contain p-1"
        height={36}
        src={organizer.logoSrc}
        width={36}
      />
      <div className="min-w-0">
        <p className="truncate text-sm font-extrabold text-white">{organizer.name}</p>
        <p className="flex items-center gap-1 text-xs font-bold text-slate-300">
          {organizer.verified ? (
            <CheckCircle2 aria-hidden className="h-3.5 w-3.5 text-accent" />
          ) : null}
          {organizer.verified ? "Verified organizer" : "Organizer"}
        </p>
      </div>
    </div>
  );
}
