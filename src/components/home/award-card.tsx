import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/src/components/home/icons";

type Props = {
  slug: string;
  title: string;
  description: string;
  detailLabel: string;
  nameImage: string;
};

/**
 * Award category card (mms_C2 item): glowing gold orb with the award's name
 * graphic, title, description, and a "Chi tiết" affordance. The whole card is a
 * single link to the Awards Information page with a category hash anchor (ID-47-52).
 */
export function AwardCard({ slug, title, description, detailLabel, nameImage }: Props) {
  return (
    <Link
      href={`/awards-information#${slug}`}
      className="group flex w-40 shrink-0 snap-start flex-col gap-3 md:w-auto md:gap-6"
    >
      <span className="gold-glow relative block aspect-square overflow-hidden rounded-xl border border-brand/60 md:rounded-[24px]">
        <Image src="/home/award-bg.png" alt="" fill sizes="(min-width:768px) 360px, 160px" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
        <span className="absolute left-1/2 top-1/2 flex h-[40%] w-[66%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          <Image src={nameImage} alt={title} fill sizes="(min-width:768px) 230px, 110px" className="object-contain" />
        </span>
      </span>

      <span className="flex flex-col gap-1 md:gap-1">
        <h3 className="text-sm font-medium text-brand md:text-2xl md:font-normal">{title}</h3>
        <span className="line-clamp-3 text-sm font-light leading-5 text-foreground/90 md:line-clamp-none md:text-base md:font-normal md:leading-6 md:tracking-[0.5px]">
          {description}
        </span>
      </span>

      <span className="inline-flex items-center gap-1 py-0 text-sm font-medium text-foreground transition-colors group-hover:text-brand md:py-4">
        {detailLabel}
        <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6" />
      </span>
    </Link>
  );
}
