import Image from "next/image";
import { Fragment } from "react";
import { HomeHeader } from "@/src/components/home/home-header";
import { HomeFooter } from "@/src/components/home/home-footer";
import { KudosSection } from "@/src/components/home/kudos-section";
import { FloatButton } from "@/src/components/home/float-button";
import { BottomNav } from "@/src/components/home/bottom-nav";
import { AwardMenu } from "@/src/components/awards/award-menu";
import { AwardDetailBlock } from "@/src/components/awards/award-detail-block";
import { AWARD_DETAILS } from "@/src/lib/award-details";

/** Awards Information — "Hệ thống giải thưởng SAA 2025" (Figma 313:8436). */
export default function AwardsInformationPage() {
  return (
    <div className="relative min-h-dvh bg-background pb-24 md:pb-0">
      {/* Keyvisual banner behind the header + hero title */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[627px] overflow-hidden">
        <Image src="/home/keyvisual.webp" alt="" fill priority sizes="100vw" className="object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-t from-background from-[4%] to-transparent to-[52%]" />
      </div>

      <HomeHeader active="awards" />

      <main className="mx-auto max-w-[1440px] px-5 pt-12 md:px-[clamp(24px,10vw,144px)] md:pt-24">
        {/* Hero title */}
        <Image
          src="/home/root-further-logo.png"
          alt="ROOT FURTHER"
          width={3059}
          height={1356}
          priority
          className="h-auto w-[230px] md:w-[338px]"
        />
        <div className="mt-12 flex flex-col gap-4 md:mt-28">
          <p className="text-center text-xl font-bold text-foreground md:text-2xl">Sun* Annual Awards 2025</p>
          <div className="h-px w-full bg-[var(--divider)]" />
          <h1 className="text-center text-[32px] font-bold leading-tight text-brand md:text-[57px] md:leading-[64px] md:tracking-[-0.25px]">
            Hệ thống giải thưởng SAA 2025
          </h1>
        </div>

        {/* Menu + award list */}
        <section className="mt-16 flex gap-10 md:mt-28 md:gap-20">
          <AwardMenu />
          <div className="flex min-w-0 flex-1 flex-col gap-16 md:max-w-[853px] md:gap-20">
            {AWARD_DETAILS.map((detail, index) => (
              <Fragment key={detail.slug}>
                {index > 0 && <div className="h-px w-full bg-[var(--divider)]" />}
                <AwardDetailBlock detail={detail} index={index} />
              </Fragment>
            ))}
          </div>
        </section>
      </main>

      <div className="mt-20 md:mt-28">
        <KudosSection />
      </div>

      <HomeFooter />
      <FloatButton />
      <BottomNav active="awards" />
    </div>
  );
}
