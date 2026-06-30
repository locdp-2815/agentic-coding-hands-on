import { getTranslations } from "next-intl/server";
import { SunLogo } from "@/src/components/brand/sun-logo";
import { LanguageSelector } from "@/src/components/i18n/language-selector";
import { GoogleLoginButton } from "@/src/components/login/google-login-button";
import { LOGIN_LOCALES } from "@/src/lib/locale";

/** The `[iOS] Login` screen — mobile-first, full-bleed brand background. */
export async function LoginScreen({ error }: { error?: string }) {
  const t = await getTranslations("login");
  const tc = await getTranslations("common");
  const errorMessage = error
    ? error === "AccessDenied"
      ? t("error.accessDenied")
      : t("error.default")
    : null;

  return (
    <main className="saa-keyvisual relative flex min-h-dvh flex-col overflow-hidden px-6 py-7 sm:px-8">
      {/* Header row */}
      <header className="flex items-center justify-between">
        <SunLogo />
        <LanguageSelector locales={LOGIN_LOCALES} />
      </header>

      {/* Hero */}
      <section className="flex flex-1 flex-col justify-center gap-6 py-10">
        <h1 className="font-light leading-[0.95] tracking-tight text-foreground text-[clamp(3.25rem,18vw,6rem)]">
          ROOT
          <br />
          FURTHER
        </h1>
        <p className="max-w-md text-base text-foreground/85 sm:text-lg">{t("description")}</p>

        {errorMessage && (
          <p
            role="alert"
            className="max-w-sm rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-2 text-sm text-red-200"
          >
            {errorMessage}
          </p>
        )}
      </section>

      {/* CTA */}
      <div className="flex justify-center pb-6">
        <GoogleLoginButton label={t("googleButton")} />
      </div>

      {/* Footer */}
      <footer className="text-center text-xs text-foreground/60">{tc("copyright")}</footer>
    </main>
  );
}
