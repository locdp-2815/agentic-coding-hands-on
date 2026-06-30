import { getTranslations } from "next-intl/server";
import { SiteHeader } from "@/src/components/chrome/site-header";
import { SiteFooter } from "@/src/components/chrome/site-footer";

/** Shared layout for not-yet-built pages — keeps chrome + links working (ID-59). */
export async function PlaceholderLayout({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  const t = await getTranslations("common.placeholder");

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center gap-3 px-6 py-24 text-center">
        <p className="text-xs uppercase tracking-widest text-brand">{t("title")}</p>
        <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">{title}</h1>
        <p className="max-w-md text-sm text-muted">{t("body")}</p>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
