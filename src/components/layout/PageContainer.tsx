import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PageContainerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "main";
};

export function PageContainer({
  children,
  className,
  as: Element = "div"
}: PageContainerProps) {
  return <Element className={cn("page-shell", className)}>{children}</Element>;
}
