"use client";

import { useTransition } from "react";
import { useLocale } from "next-intl";
import { Dropdown, DropdownItem } from "@/src/components/ui/dropdown";
import { setLocale } from "@/src/lib/locale-actions";
import { LOCALE_LABEL, type Locale } from "@/src/lib/locale";

const FLAG: Record<Locale, string> = { vi: "🇻🇳", en: "🇬🇧", ja: "🇯🇵" };

/** Reusable language switcher. `locales` controls which options are offered. */
export function LanguageSelector({ locales }: { locales: readonly Locale[] }) {
  const active = useLocale() as Locale;
  const [pending, startTransition] = useTransition();

  function choose(locale: Locale) {
    startTransition(() => setLocale(locale));
  }

  return (
    <Dropdown
      label="Select language"
      align="right"
      triggerClassName="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm text-foreground hover:bg-white/5 disabled:opacity-60"
      trigger={
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden>{FLAG[active]}</span>
          <span className="font-medium">{LOCALE_LABEL[active]}</span>
          <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden className={pending ? "animate-pulse" : ""}>
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
        </span>
      }
    >
      {locales.map((loc) => (
        <DropdownItem key={loc} onSelect={() => choose(loc)}>
          <span aria-hidden>{FLAG[loc]}</span>
          <span>{LOCALE_LABEL[loc]}</span>
        </DropdownItem>
      ))}
    </Dropdown>
  );
}
