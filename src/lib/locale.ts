/** Supported UI locales. `vi` is the project default (design source language). */
export const SUPPORTED_LOCALES = ["vi", "en", "ja"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "vi";
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Locales exposed in each screen's language switcher (per design specs). */
export const LOGIN_LOCALES: readonly Locale[] = ["vi", "en", "ja"];
export const HOME_LOCALES: readonly Locale[] = ["vi", "en"];

/** Short label shown in the switcher (matches design: VN/EN/JA). */
export const LOCALE_LABEL: Record<Locale, string> = {
  vi: "VN",
  en: "EN",
  ja: "JA",
};

export function isSupportedLocale(value: unknown): value is Locale {
  return typeof value === "string" && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}
