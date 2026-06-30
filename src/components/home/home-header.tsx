import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { HOME_LOCALES } from "@/src/lib/locale";
import { HomeLanguage } from "@/src/components/home/home-language";
import { SearchIcon, BellIcon, ProfileIcon } from "@/src/components/home/icons";

type NavKey = "about" | "awards" | "kudos";

/**
 * Home / Awards top bar (mms_A1). Mobile: transparent overlay — logo + language
 * + search + bell. Desktop: translucent bar — logo + nav + bell(•) + language +
 * profile. `active` marks the current nav item. Controls are placeholders.
 */
export async function HomeHeader({ active = "about" }: { active?: NavKey }) {
  const t = await getTranslations("common");

  const link = (key: NavKey, href: string, label: string) =>
    key === active ? (
      <Link
        href={href}
        aria-current="page"
        className="border-b border-brand px-4 py-2 text-sm font-bold text-brand [text-shadow:0_0_6px_#fae287]"
      >
        {label}
      </Link>
    ) : (
      <Link href={href} className="rounded px-4 py-2 text-sm font-bold text-foreground transition-colors hover:text-brand">
        {label}
      </Link>
    );

  return (
    <header className="relative z-20 flex items-center justify-between gap-3 px-5 py-3 md:bg-[rgba(16,20,23,0.8)] md:px-[clamp(24px,6vw,144px)] md:backdrop-blur-md">
      <div className="flex items-center gap-16">
        <Link href="/" aria-label="Home" className="shrink-0">
          <Image src="/home/logo.png" alt="" width={1517} height={1427} priority className="h-10 w-auto md:h-12" />
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          {link("about", "/about", t("nav.aboutSaa"))}
          {link("awards", "/awards-information", t("nav.awardsInfo"))}
          {link("kudos", "/kudos", t("nav.kudos"))}
        </nav>
      </div>

      {/* Right cluster — mobile */}
      <div className="flex items-center gap-3 md:hidden">
        <HomeLanguage locales={HOME_LOCALES} />
        <button type="button" aria-label="Search" className="text-foreground transition-colors hover:text-brand">
          <SearchIcon className="h-6 w-6" />
        </button>
        <button type="button" aria-label="Notifications" className="text-foreground transition-colors hover:text-brand">
          <BellIcon className="h-6 w-6" />
        </button>
      </div>

      {/* Right cluster — desktop */}
      <div className="hidden items-center gap-4 md:flex">
        <button type="button" aria-label="Notifications" className="relative flex size-10 items-center justify-center rounded text-foreground transition-colors hover:text-brand">
          <BellIcon className="h-6 w-6" />
          <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-[#d4271d]" />
        </button>
        <HomeLanguage locales={HOME_LOCALES} triggerClassName="inline-flex items-center gap-2 rounded p-2 text-foreground" />
        <button type="button" aria-label="Profile" className="flex size-10 items-center justify-center rounded border border-[var(--gold-border)] text-foreground transition-colors hover:text-brand">
          <ProfileIcon className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
}
