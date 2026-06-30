"use client";

import { useTransition } from "react";
import { useLocale } from "next-intl";
import { Dropdown, DropdownItem } from "@/src/components/ui/dropdown";
import { setLocale } from "@/src/lib/locale-actions";
import { LOCALE_LABEL, type Locale } from "@/src/lib/locale";
import { VnFlag, ChevronDown } from "@/src/components/home/icons";

/** Home language switcher (mms_A1.7) — current-locale flag + label + chevron. */
export function HomeLanguage({
  locales,
  triggerClassName,
}: {
  locales: readonly Locale[];
  triggerClassName?: string;
}) {
  const active = useLocale() as Locale;
  const [pending, startTransition] = useTransition();

  return (
    <Dropdown
      label="Select language"
      align="right"
      triggerClassName={
        triggerClassName ??
        "inline-flex items-center gap-2 rounded text-foreground disabled:opacity-60"
      }
      trigger={
        <span className="inline-flex items-center gap-2">
          {active === "vi" && <VnFlag className="h-[15px] w-5 shrink-0 rounded-[2px]" />}
          <span className="font-bold">{LOCALE_LABEL[active]}</span>
          <ChevronDown className={`h-5 w-5 ${pending ? "animate-pulse" : ""}`} />
        </span>
      }
    >
      {locales.map((loc) => (
        <DropdownItem key={loc} onSelect={() => startTransition(() => setLocale(loc))}>
          {loc === "vi" && <VnFlag className="h-[15px] w-5 rounded-[2px]" />}
          <span>{LOCALE_LABEL[loc]}</span>
        </DropdownItem>
      ))}
    </Dropdown>
  );
}
