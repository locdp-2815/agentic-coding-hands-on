"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

const LINKS = [
  { href: "/", key: "aboutSaa" },
  { href: "/awards-information", key: "awardsInfo" },
  { href: "/kudos", key: "kudos" },
] as const;

/** Primary navigation links with active + hover states (Homepage ID-9/20-23). */
export function NavLinks({ className }: { className?: string }) {
  const pathname = usePathname();
  const t = useTranslations("common.nav");

  return (
    <nav className={`flex items-center gap-1 ${className ?? ""}`}>
      {LINKS.map(({ href, key }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`rounded-md px-3 py-2 text-sm transition-colors hover:bg-white/10 ${
              active ? "font-semibold text-brand underline underline-offset-8" : "text-foreground/85"
            }`}
          >
            {t(key)}
          </Link>
        );
      })}
    </nav>
  );
}
