"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { isSupportedLocale, LOCALE_COOKIE, type Locale } from "@/src/lib/locale";

/**
 * Persist the chosen locale in a cookie and refresh so Server Components
 * re-render with the new messages. Cookie-based locale (no URL prefix).
 */
export async function setLocale(locale: Locale): Promise<void> {
  if (!isSupportedLocale(locale)) return;
  const store = await cookies();
  store.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  revalidatePath("/", "layout");
}
