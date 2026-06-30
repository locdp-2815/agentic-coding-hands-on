import Image from "next/image";
import { ArrowUpRight } from "@/src/components/home/icons";

/** Rank badge pill. variant: "rising" = green text / dark bg, "legend" = gold text / shimmer bg */
function RankBadge({ variant }: { variant: "rising" | "legend" }) {
  if (variant === "rising") {
    return (
      <div className="relative h-[19px] w-[109px] overflow-hidden rounded-[48px] border-[0.5px] border-brand">
        {/* dark overlay bg */}
        <div className="absolute inset-0 overflow-hidden">
          <Image src="/kudos/badge-bg.png" alt="" fill className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-[rgba(9,36,50,0.5)]" />
        <span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[11.365px] font-bold leading-none tracking-[0.08px]"
          style={{ textShadow: "0px 0.386px 1.543px black" }}
        >
          <span className="text-[#cdff60]">Rising </span>
          <span className="text-white">Hero</span>
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-[19px] w-[109px] overflow-hidden rounded-[48px] border-[0.5px] border-brand">
      <div className="absolute inset-0 overflow-hidden">
        <Image src="/kudos/badge-bg.png" alt="" fill className="object-cover" />
      </div>
      {/* shimmer overlay */}
      <Image
        src="/kudos/badge-shimmer.png"
        alt=""
        width={147}
        height={28}
        className="pointer-events-none absolute left-[-3px] top-[2px] mix-blend-screen"
      />
      <span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[12.821px] font-bold leading-none tracking-[0.09px]"
        style={{ textShadow: "0px 0px 1.3px white" }}
      >
        <span className="text-brand">Legend </span>
        <span className="text-white">Hero</span>
      </span>
    </div>
  );
}

/** One user info block (avatar + name + dept + badge) */
function UserInfo({
  avatarSrc,
  name,
  dept,
  rank,
}: {
  avatarSrc: string;
  name: string;
  dept: string;
  rank: "rising" | "legend";
}) {
  return (
    <div className="flex flex-col items-center gap-[13px]">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
        <Image src={avatarSrc} alt={name} fill className="object-cover" />
      </div>
      <div className="flex w-[235px] flex-col gap-0.5 items-start">
        <p className="w-full text-center text-[16px] font-bold leading-6 tracking-[0.15px] text-[#00101a]">
          {name}
        </p>
        <div className="flex w-full items-center justify-center gap-[10px]">
          <span className="text-[14px] font-bold leading-5 tracking-[0.1px] text-[#999] whitespace-nowrap">
            {dept}
          </span>
          {/* dot separator */}
          <div className="relative h-1 w-1 shrink-0">
            <Image src="/kudos/dot.svg" alt="" fill />
          </div>
          <RankBadge variant={rank} />
        </div>
      </div>
    </div>
  );
}

export interface KudoCardData {
  senderAvatar: string;
  senderName: string;
  senderDept: string;
  senderRank: "rising" | "legend";
  receiverAvatar: string;
  receiverName: string;
  receiverDept: string;
  receiverRank: "rising" | "legend";
  timestamp: string;
  category: string;
  message: string;
  hashtags: string;
  hearts: string;
}

interface Props {
  data: KudoCardData;
  /** true = center/active card (full opacity, gold glow); false = side card (dimmed) */
  active?: boolean;
}

export function HighlightKudoCard({ data, active = false }: Props) {
  return (
    <div
      className={[
        "flex flex-col gap-4 overflow-hidden rounded-2xl border-4 border-brand pb-4 pt-6 px-6 shrink-0 w-[528px] transition-opacity duration-300",
        "bg-[#fff8e1]", // primarybutton-hover / cream card fill
        active
          ? "opacity-100 shadow-[0_0_32px_4px_rgba(255,234,158,0.18)]"
          : "opacity-50",
      ].join(" ")}
    >
      {/* Header: sender → arrow → receiver */}
      <div className="flex items-start justify-between w-full">
        <UserInfo
          avatarSrc={data.senderAvatar}
          name={data.senderName}
          dept={data.senderDept}
          rank={data.senderRank}
        />
        {/* paper-plane send icon */}
        <div className="flex items-center self-stretch py-4">
          <div className="relative h-8 w-8 shrink-0 overflow-hidden">
            <Image src="/kudos/send-arrow.svg" alt="Send" fill className="object-contain" />
          </div>
        </div>
        <UserInfo
          avatarSrc={data.receiverAvatar}
          name={data.receiverName}
          dept={data.receiverDept}
          rank={data.receiverRank}
        />
      </div>

      {/* Gold divider */}
      <div className="h-px w-full bg-brand" />

      {/* Content area */}
      <div className="flex flex-col gap-4 items-end w-full">
        <p className="w-full text-[16px] font-bold leading-6 tracking-[0.5px] text-[#999]">
          {data.timestamp}
        </p>
        <p className="w-full text-center text-[16px] font-bold leading-6 tracking-[0.5px] text-[#00101a]">
          {data.category}
        </p>
        {/* message box */}
        <div className="h-[120px] w-full overflow-hidden">
          <div className="h-full w-full rounded-xl border border-brand bg-[rgba(255,234,158,0.4)] px-6 py-4">
            <p className="h-full w-full overflow-hidden text-ellipsis text-justify text-[20px] font-bold leading-8 text-[#00101a]">
              {data.message}
            </p>
          </div>
        </div>
        {/* hashtags */}
        <p className="w-full overflow-hidden text-ellipsis whitespace-pre text-[16px] font-bold leading-6 tracking-[0.5px] text-[#d4271d]">
          {data.hashtags}
        </p>
      </div>

      {/* Gold divider */}
      <div className="h-px w-full bg-brand" />

      {/* Footer: hearts + actions */}
      <div className="flex items-center justify-between w-full">
        {/* hearts */}
        <div className="flex items-center gap-1">
          <span className="text-[24px] font-bold leading-8 text-[#00101a] whitespace-nowrap">
            {data.hearts}
          </span>
          <div className="relative h-8 w-8 shrink-0 overflow-hidden">
            <Image src="/kudos/heart-icon.svg" alt="Likes" fill className="object-contain" />
          </div>
        </div>

        {/* action buttons */}
        <div className="flex items-center gap-2">
          <button type="button" className="flex items-center gap-1 rounded p-4">
            <span className="text-[16px] font-bold leading-6 text-[#00101a]">Copy Link</span>
            <div className="relative h-6 w-6 shrink-0 overflow-hidden">
              <Image src="/kudos/copy-link-icon.svg" alt="" fill className="object-contain" />
            </div>
          </button>
          <button type="button" className="flex items-center gap-1 rounded p-4">
            <span className="text-[16px] font-bold leading-6 text-[#00101a]">Xem chi tiết</span>
            <ArrowUpRight className="h-6 w-6 text-[#00101a]" />
          </button>
        </div>
      </div>
    </div>
  );
}
