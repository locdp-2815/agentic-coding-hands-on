import { getTranslations } from "next-intl/server";
import { AwardCard } from "@/src/components/home/award-card";
import { SectionHeader } from "@/src/components/home/section-header";
import { AWARD_CATEGORIES } from "@/src/lib/awards";

/** Awards system (mms_C): header + mobile rail / desktop 2×3 grid of award cards. */
export async function AwardsSection() {
  const t = await getTranslations("home.awards");
  const tc = await getTranslations("common");

  return (
    <section className="px-5 py-8 md:mx-auto md:max-w-[1224px] md:px-[clamp(24px,6vw,144px)] md:py-20">
      <SectionHeader caption={t("caption")} title={t("title")} />

      <div className="no-scrollbar -mx-5 mt-6 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-16 md:grid md:grid-cols-3 md:gap-x-12 md:gap-y-16 md:overflow-visible md:px-0 md:pb-0">
        {AWARD_CATEGORIES.map(({ slug, key, nameImage }) => (
          <AwardCard
            key={slug}
            slug={slug}
            title={t(`${key}.title`)}
            description={t(`${key}.desc`)}
            detailLabel={tc("detail")}
            nameImage={nameImage}
          />
        ))}
      </div>
    </section>
  );
}
