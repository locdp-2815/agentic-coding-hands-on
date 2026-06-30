import Image from "next/image";
import { getTranslations } from "next-intl/server";

/**
 * "Root Further" theme copy. Mobile shows the condensed note (mms_3_note);
 * desktop shows the full essay (mms_B4) with the faint ROOT FURTHER watermark.
 */
export async function RootFurtherContent() {
  const t = await getTranslations("home");
  const r = await getTranslations("home.rootFurther");

  return (
    <>
      {/* Mobile: condensed note */}
      <section className="px-5 py-8 md:hidden">
        <p className="text-sm font-light leading-6 text-foreground/90">{t("note")}</p>
      </section>

      {/* Desktop: full essay */}
      <section className="relative mx-auto hidden max-w-[1152px] px-16 py-28 md:block">
        <Image
          src="/home/root-further-logo.png"
          alt=""
          aria-hidden
          width={3059}
          height={1356}
          className="pointer-events-none absolute left-1/2 top-12 w-[640px] -translate-x-1/2 opacity-[0.05]"
        />
        <div className="relative space-y-6 text-justify text-2xl font-bold leading-8 text-foreground">
          <p>{r("p1")}</p>
          <p>{r("p2")}</p>
          <p>{r("p3")}</p>
        </div>
        <blockquote className="relative my-14 text-center">
          <p className="text-2xl font-bold leading-8 text-foreground">{`“${r("quote")}”`}</p>
          <p className="text-xl font-bold leading-8 text-foreground">{r("quoteAttr")}</p>
        </blockquote>
        <div className="relative space-y-6 text-justify text-2xl font-bold leading-8 text-foreground">
          <p>{r("p4")}</p>
          <p>{r("p5")}</p>
        </div>
      </section>
    </>
  );
}
