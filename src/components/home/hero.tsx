import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { HomeHeader } from "@/src/components/home/home-header";
import { Countdown } from "@/src/components/home/countdown";
import { ArrowUpRight } from "@/src/components/home/icons";

/** Key-visual hero (mms_3.5 + mms_B): logo, countdown, event info, CTAs over the keyvisual art. */
export async function Hero() {
  const t = await getTranslations("home");

  return (
    <section className="relative isolate overflow-hidden">
      {/* Keyvisual artwork + legibility scrims */}
      <div className="absolute inset-0 -z-10">
        <Image src="/home/keyvisual.webp" alt="" fill priority sizes="100vw" className="object-cover object-top" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to top right, #00101a 22%, rgba(0,16,26,0.55) 44%, rgba(0,16,26,0) 70%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-background" />
      </div>

      <HomeHeader />

      <div className="relative px-5 pb-12 pt-6 md:mx-auto md:max-w-[1224px] md:px-[clamp(24px,6vw,144px)] md:pb-28 md:pt-32">
        <Image
          src="/home/root-further-logo.png"
          alt="ROOT FURTHER"
          width={3059}
          height={1356}
          priority
          className="h-auto w-[230px] md:w-[451px]"
        />

        <div className="mt-8 md:mt-10">
          <Countdown />
        </div>

        <dl className="mt-8 flex flex-col gap-2 md:mt-10">
          <div className="flex items-center gap-2 md:gap-3">
            <dt className="text-sm font-bold text-foreground md:text-base">{t("event.timeLabel")}</dt>
            <dd className="text-lg font-bold text-brand md:text-2xl">{t("event.time")}</dd>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <dt className="text-sm font-bold text-foreground md:text-base">{t("event.placeLabel")}</dt>
            <dd className="text-lg font-bold text-brand md:text-2xl">{t("event.place")}</dd>
          </div>
          <p className="max-w-[20rem] text-sm font-bold leading-5 text-foreground md:max-w-none md:text-base">
            {t("event.livestream")}
          </p>
        </dl>

        <div className="mt-8 flex gap-4 md:mt-10 md:gap-10">
          <Link
            href="/awards-information"
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded bg-brand px-3 text-sm font-bold text-[var(--ink)] transition-colors hover:bg-brand-strong md:h-auto md:flex-none md:px-6 md:py-4 md:text-[22px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {t("cta.aboutAwards")}
            <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6" />
          </Link>
          <Link
            href="/kudos"
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded border border-[var(--gold-border)] bg-brand/10 px-3 text-sm font-bold text-foreground transition-colors hover:bg-brand/20 md:h-auto md:flex-none md:px-6 md:py-4 md:text-[22px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {t("cta.aboutKudos")}
            <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6" />
          </Link>
        </div>
      </div>
    </section>
  );
}
