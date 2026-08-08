import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p className="mb-3 inline-flex rounded-full bg-accentSoft px-3 py-1 text-xs font-extrabold uppercase text-textPrimary">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="section-heading text-4xl text-textPrimary md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-textSecondary md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
