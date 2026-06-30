import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { SunLogo } from "@/src/components/brand/sun-logo";

const FOOTER_LINKS = [
  { href: "/", key: "aboutSaa" },
  { href: "/awards-information", key: "awardsInfo" },
  { href: "/kudos", key: "kudos" },
  { href: "/about", key: "generalStandards" },
] as const;

/** Site footer (Homepage 7): logo · nav links · copyright. */
export async function SiteFooter() {
  const t = await getTranslations("common");

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-8 md:flex-row md:justify-between">
        <Link href="/" aria-label="Home">
          <SunLogo />
        </Link>
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map(({ href, key }) => (
            <Link key={`${href}-${key}`} href={href} className="text-sm text-foreground/80 hover:text-brand">
              {t(`nav.${key}`)}
            </Link>
          ))}
        </nav>
        <p className="text-xs text-foreground/60">{t("copyright")}</p>
      </div>
    </footer>
  );
}
