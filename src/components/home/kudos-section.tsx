import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/src/components/home/section-header";
import { ArrowUpRight } from "@/src/components/home/icons";

/** Sun* Kudos section (mms_D). Mobile: stacked banner + note. Desktop: overlaid banner. */
export async function KudosSection() {
  const t = await getTranslations("home.kudos");
  const tc = await getTranslations("common");

  const detailButton = (
    <Link
      href="/kudos"
      className="inline-flex h-10 items-center justify-center gap-2 rounded bg-brand px-6 text-sm font-bold text-[var(--ink)] transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:py-4"
    >
      {tc("detail")}
      <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6" />
    </Link>
  );

  return (
    <section className="px-5 py-8 md:mx-auto md:max-w-[1224px] md:px-[clamp(24px,6vw,144px)] md:py-20">
      {/* Mobile: stacked */}
      <div className="md:hidden">
        <SectionHeader caption={t("label")} title={t("title")} />
        <div className="mt-6 overflow-hidden rounded-xl">
          <Image src="/home/kudos-banner.png" alt="Sun* Kudos" width={335} height={146} className="h-auto w-full" />
        </div>
        <h3 className="mt-6 text-sm font-bold text-foreground">{t("noteTitle")}</h3>
        <p className="mt-2 text-sm font-light leading-6 text-foreground/90">{t("note")}</p>
        <div className="mt-6">{detailButton}</div>
      </div>

      {/* Desktop: content overlaid on the brand banner */}
      <div className="relative hidden h-[500px] overflow-hidden rounded-2xl md:block">
        <Image src="/home/kudos-bg.jpg" alt="" fill sizes="1224px" className="object-cover" />
        <div className="absolute right-[7%] top-1/2 flex -translate-y-1/2 items-center gap-3">
          <Image src="/home/logo.png" alt="" width={1517} height={1427} className="h-14 w-auto" />
          <span className="text-[96px] font-bold leading-none tracking-[-0.07em] text-[#dbd1c1]">KUDOS</span>
        </div>
        <div className="absolute left-[6%] top-1/2 flex max-w-[460px] -translate-y-1/2 flex-col gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-2xl font-bold text-foreground">{t("label")}</p>
            <p className="text-[57px] font-bold leading-[64px] tracking-[-0.25px] text-brand">{t("title")}</p>
            <div className="text-justify text-base font-bold leading-6 text-foreground">
              <p>{t("noteTitle")}</p>
              <p>{t("note")}</p>
            </div>
          </div>
          {detailButton}
        </div>
      </div>
    </section>
  );
}
