import type { ReactNode } from "react";
import Link from "next/link";

type SharedButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  icon?: ReactNode;
};

const variantClasses = {
  primary:
    "bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:opacity-85",
  secondary:
    "border border-[var(--color-outline)] text-[var(--color-text)] hover:bg-[var(--color-text)] hover:text-[var(--color-bg)]",
  ghost: "text-[var(--color-text)] hover:text-white",
} as const;

const baseClassName =
  "group inline-flex items-center justify-center gap-3 px-8 py-4 text-[11px] font-extrabold uppercase tracking-[0.26em] transition";

export default function SharedButton({
  children,
  href,
  variant = "primary",
  className = "",
  icon,
}: SharedButtonProps) {
  const classes = `${baseClassName} ${variantClasses[variant]} ${className}`.trim();

  if (!href) {
    return <span className={classes}>{children}{icon}</span>;
  }

  if (href.startsWith("/")) {
    return (
      <Link className={classes} href={href}>
        {children}
        {icon}
      </Link>
    );
  }

  return (
    <a className={classes} href={href}>
      {children}
      {icon}
    </a>
  );
}
