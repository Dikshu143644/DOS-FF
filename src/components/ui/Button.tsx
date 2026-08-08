import Link from "next/link";
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold transition duration-200 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-55",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-textPrimary shadow-[0_14px_32px_rgba(183,255,0,0.34)] hover:-translate-y-0.5 hover:bg-accentBright",
        secondary:
          "border border-[var(--border-soft)] bg-white/80 text-textPrimary shadow-card backdrop-blur-xl hover:-translate-y-0.5 hover:bg-white",
        dark:
          "bg-textPrimary text-white shadow-floating hover:-translate-y-0.5 hover:bg-slate-900",
        ghost:
          "bg-transparent text-textPrimary hover:bg-white/70",
        outline:
          "border border-slate-300 bg-transparent text-textPrimary hover:border-textPrimary hover:bg-white/70"
      },
      size: {
        sm: "min-h-10 px-4 text-xs",
        md: "min-h-11 px-5 text-sm",
        lg: "min-h-12 px-6 text-base"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonStyles> & {
    href?: string;
    icon?: React.ReactNode;
    loading?: boolean;
  };

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      href,
      icon,
      loading,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    const content = (
      <>
        {loading ? <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> : icon}
        <span>{children}</span>
      </>
    );

    if (href) {
      return (
        <Link
          aria-disabled={disabled || loading}
          className={cn(buttonStyles({ variant, size }), className)}
          href={href}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        className={cn(buttonStyles({ variant, size }), className)}
        disabled={disabled || loading}
        type={type}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
