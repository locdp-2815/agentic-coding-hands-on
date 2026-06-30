import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

/** Desktop footer (mms_7_Footer) — logo, nav links, copyright. Hidden on mobile. */
export async function HomeFooter() {
  const t = await getTranslations("common");

  return (
    <footer className="hidden border-t border-[var(--divider)] md:block">
      <div className="mx-auto flex max-w-[1332px] items-center justify-between gap-8 px-[clamp(24px,5vw,90px)] py-10">
        <div className="flex items-center gap-20">
          <Link href="/" aria-label="Home">
            <Image src="/home/logo.png" alt="" width={1517} height={1427} className="h-16 w-auto" />
          </Link>
          <nav className="flex items-center gap-12">
            <Link href="/about" className="text-base font-bold text-foreground transition-colors hover:text-brand">{t("nav.aboutSaa")}</Link>
            <Link href="/awards-information" className="text-base font-bold text-foreground transition-colors hover:text-brand">{t("nav.awardsInfo")}</Link>
            <Link href="/kudos" className="text-base font-bold text-foreground transition-colors hover:text-brand">{t("nav.kudos")}</Link>
            <Link href="/about" className="text-base font-bold text-foreground transition-colors hover:text-brand">{t("nav.generalStandards")}</Link>
          </nav>
        </div>
        <p className="text-base text-foreground">{t("copyright")}</p>
      </div>
    </footer>
  );
}
