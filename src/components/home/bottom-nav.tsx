import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { HomeIcon, AwardIcon, KudosNavIcon, ProfileIcon } from "@/src/components/home/icons";

type TabKey = "saa" | "awards" | "kudos" | "profile";

/** Fixed bottom tab bar (mms_7_nav bar). `active` marks the current tab. */
export async function BottomNav({ active = "saa" }: { active?: TabKey }) {
  const t = await getTranslations("home.tabs");

  const items = [
    { key: "saa", href: "/", label: t("saa"), Icon: HomeIcon },
    { key: "awards", href: "/awards-information", label: t("awards"), Icon: AwardIcon },
    { key: "kudos", href: "/kudos", label: t("kudos"), Icon: KudosNavIcon },
    { key: "profile", href: "/profile", label: t("profile"), Icon: ProfileIcon },
  ].map((it) => ({ ...it, active: it.key === active }));

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between rounded-t-[20px] border-t border-white/10 bg-[#FFEA9E]/[0.12] px-6 py-3 backdrop-blur-xl md:hidden">
      {items.map(({ href, label, Icon, active }) => (
        <Link
          key={href}
          href={href}
          aria-current={active ? "page" : undefined}
          className={`flex flex-col items-center gap-1 text-xs transition-colors ${active ? "text-[#FFEA9E]" : "text-foreground/90 hover:text-[#FFEA9E]"}`}
        >
          <Icon className="h-6 w-6" />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
