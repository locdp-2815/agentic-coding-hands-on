import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "brand" | "outline" | "ghost";

const VARIANTS: Record<Variant, string> = {
  brand:
    "bg-brand text-[#1a1206] hover:bg-brand-strong font-semibold shadow-[0_6px_24px_rgba(242,207,99,0.35)]",
  outline:
    "border border-border text-foreground hover:bg-white/5 hover:border-brand",
  ghost: "text-foreground/90 hover:bg-white/5",
};

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 h-12 text-sm tracking-wide transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function classes(variant: Variant, className?: string) {
  return `${BASE} ${VARIANTS[variant]} ${className ?? ""}`.trim();
}

/** Button rendered as a real <button>. */
export function Button({
  variant = "brand",
  className,
  children,
  ...props
}: { variant?: Variant; children: ReactNode } & ComponentProps<"button">) {
  return (
    <button className={classes(variant, className)} {...props}>
      {children}
    </button>
  );
}

/** Button styled as a navigation link. */
export function ButtonLink({
  variant = "brand",
  className,
  children,
  href,
  ...props
}: { variant?: Variant; children: ReactNode } & ComponentProps<typeof Link>) {
  return (
    <Link href={href} className={classes(variant, className)} {...props}>
      {children}
    </Link>
  );
}
