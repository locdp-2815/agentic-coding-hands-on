import Image from "next/image";
import type { AwardDetail } from "@/src/lib/award-details";
import { TargetIcon, DiamondIcon, LicenseIcon } from "@/src/components/home/icons";

/** One award detail (mms_D): glowing orb + frosted card (desc, count, value). */
export function AwardDetailBlock({ detail, index }: { detail: AwardDetail; index: number }) {
  const orbRight = index % 2 === 1;

  const orb = (
    <div className="gold-glow relative size-[280px] shrink-0 overflow-hidden rounded-[24px] border border-brand/95 md:size-[336px]">
      <Image src="/home/award-bg.png" alt="" fill sizes="336px" className="object-cover" />
      <span className="absolute left-1/2 top-1/2 w-[66%] -translate-x-1/2 -translate-y-1/2">
        <Image src={detail.nameImage} alt={detail.title} width={480} height={detail.nameH} className="h-auto w-full" />
      </span>
    </div>
  );

  const content = (
    <div className="flex flex-col gap-8 rounded-2xl backdrop-blur-[32px] md:w-[480px]">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <TargetIcon className="h-6 w-6 shrink-0 text-brand" />
          <h3 className="text-2xl font-bold text-brand">{detail.title}</h3>
        </div>
        <div className="space-y-4 text-justify text-base font-bold leading-6 tracking-[0.5px] text-foreground">
          {detail.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      <div className="h-px w-full bg-[var(--divider)]" />

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <DiamondIcon className="h-6 w-6 shrink-0 text-brand" />
        <span className="text-2xl font-bold text-brand">Số lượng giải thưởng:</span>
        <span className="flex items-center gap-2">
          <span className="text-4xl font-bold leading-[44px] text-foreground">{detail.count}</span>
          <span className="w-[60px] text-sm font-bold leading-5 text-foreground">{detail.countUnit}</span>
        </span>
      </div>

      <div className="h-px w-full bg-[var(--divider)]" />

      <div className="flex flex-col gap-4">
        {detail.values.map((v, i) => (
          <div key={i} className="flex flex-col gap-4">
            {i > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[var(--divider)]">Hoặc</span>
                <span className="h-px flex-1 bg-[var(--divider)]" />
              </div>
            )}
            <div className="flex items-center gap-4">
              <LicenseIcon className="h-6 w-6 shrink-0 text-brand" />
              <span className="text-2xl font-bold text-brand">Giá trị giải thưởng:</span>
            </div>
            <span className="text-4xl font-bold leading-[44px] text-foreground">{v.amount}</span>
            {v.note && <span className="text-sm font-bold leading-5 text-foreground">{v.note}</span>}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div
      id={detail.slug}
      className={`flex scroll-mt-28 flex-col gap-8 md:flex-row md:gap-10 ${orbRight ? "md:flex-row-reverse md:justify-end" : ""}`}
    >
      {orb}
      {content}
    </div>
  );
}
