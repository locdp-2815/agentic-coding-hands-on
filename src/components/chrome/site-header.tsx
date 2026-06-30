import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getSession, isAdmin } from "@/src/lib/session";
import { SunLogo } from "@/src/components/brand/sun-logo";
import { NavLinks } from "@/src/components/chrome/nav-links";
import { NotificationBell } from "@/src/components/chrome/notification-bell";
import { AccountMenu } from "@/src/components/chrome/account-menu";
import { LanguageSelector } from "@/src/components/i18n/language-selector";
import { HOME_LOCALES } from "@/src/lib/locale";

/** Sticky, auth-aware site header (Homepage A1). */
export async function SiteHeader() {
  const session = await getSession();
  const t = await getTranslations("common");

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
        <Link href="/" aria-label="Home" className="shrink-0">
          <SunLogo />
        </Link>

        <NavLinks className="hidden md:flex" />

        <div className="flex items-center gap-2">
          <LanguageSelector locales={HOME_LOCALES} />
          {session ? (
            <>
              <NotificationBell unreadCount={0} />
              <AccountMenu
                name={session.user?.name}
                image={session.user?.image}
                isAdmin={isAdmin(session)}
              />
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-[#1a1206] hover:bg-brand-strong"
            >
              {t("signIn")}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
