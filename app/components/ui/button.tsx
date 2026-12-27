import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "dark" | "light" | "outline" | "outlineLight";
type ButtonSize = "default" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  dark: "bg-ink text-ink-foreground hover:bg-primary",
  light: "bg-card text-ink hover:bg-secondary",
  outline: "border border-input bg-transparent text-foreground hover:border-primary hover:text-primary",
  outlineLight:
    "border border-ink-foreground text-ink-foreground hover:bg-ink-foreground hover:text-ink",
};

const sizes: Record<ButtonSize, string> = {
  default: "px-6 py-3.5",
  sm: "px-4 py-2.5 text-xs",
};

export function buttonStyles(options: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  const { variant = "primary", size = "default", className = "" } = options;
  return [base, variants[variant], sizes[size], className].filter(Boolean).join(" ");
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "default",
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonStyles({ variant, size, className });
  const isExternal = /^(https?:|mailto:|tel:)/.test(href);

  if (isExternal) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
