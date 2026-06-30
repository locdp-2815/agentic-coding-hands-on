import Image from "next/image";
import { RankBadgeComponent, type RankBadge } from "./rank-badge";

export interface UserInfo {
  name: string;
  department: string;
  rank: RankBadge;
  avatarSrc: string;
}

export interface KudoPostProps {
  sender: UserInfo;
  receiver: UserInfo;
  timestamp: string;
  category: string;
  message: string;
  hashtags: string;
  hearts: string;
}

function UserBlock({ user }: { user: UserInfo }) {
  return (
    <div className="flex w-[235px] flex-col items-center gap-[13px]">
      <div className="relative size-[64px] overflow-hidden rounded-full">
        <Image alt={user.name} src={user.avatarSrc} fill className="object-cover" unoptimized />
      </div>
      <div className="flex w-full flex-col items-center gap-[2px]">
        <p className="w-full text-center text-[16px] font-bold leading-[24px] tracking-[0.15px] text-[#00101a]">
          {user.name}
        </p>
        <div className="flex w-full items-center justify-center gap-[10px]">
          <span className="text-[14px] font-bold leading-[20px] tracking-[0.1px] text-[#999]">
            {user.department}
          </span>
          <span className="inline-block size-[4px] rounded-full bg-[#999]" />
          <RankBadgeComponent rank={user.rank} />
        </div>
      </div>
    </div>
  );
}

function TeamPhotos() {
  return (
    <div className="flex w-full items-center gap-[16px]">
      {Array.from({ length: 5 }, (_, i) => (
        <div
          key={i}
          className="relative size-[88px] shrink-0 overflow-hidden rounded-[4px] border border-[#ffea9e] bg-white"
        >
          <Image alt="" src="/kudos/sample-image.png" fill className="object-cover" unoptimized />
        </div>
      ))}
    </div>
  );
}

export function KudoPost({
  sender,
  receiver,
  timestamp,
  category,
  message,
  hashtags,
  hearts,
}: KudoPostProps) {
  return (
    <div className="flex w-[680px] shrink-0 flex-col gap-[16px] overflow-hidden rounded-[24px] bg-[#fff8e1] pb-[16px] pt-[40px] px-[40px]">
      {/* Sender → receiver row */}
      <div className="flex w-full items-start justify-between">
        <UserBlock user={sender} />
        <div className="flex self-stretch items-start py-[16px]">
          <div className="relative size-[32px] overflow-hidden">
            <Image alt="" src="/kudos/icon-send.svg" fill className="object-contain" unoptimized />
          </div>
        </div>
        <UserBlock user={receiver} />
      </div>

      {/* Gold divider */}
      <div className="h-px w-full bg-[#ffea9e]" />

      {/* Content */}
      <div className="flex w-full flex-col gap-[16px]">
        <p className="text-[16px] font-bold leading-[24px] tracking-[0.5px] text-[#999]">
          {timestamp}
        </p>

        {/* Category + edit icon */}
        <div className="flex w-[600px] items-center">
          <p className="w-[600px] mr-[-32px] text-center text-[16px] font-bold leading-[24px] tracking-[0.5px] text-[#00101a]">
            {category}
          </p>
          <div className="relative size-[32px] overflow-hidden">
            <Image alt="" src="/kudos/icon-pen.svg" fill className="object-contain" unoptimized />
          </div>
        </div>

        {/* Message box */}
        <div className="w-full rounded-[12px] border border-[#ffea9e] bg-[rgba(255,234,158,0.4)] px-[24px] py-[16px]">
          <div className="flex h-[160px] w-full items-center">
            <p className="flex-1 text-[20px] font-bold leading-[32px] text-[#00101a] text-justify">
              {message}
            </p>
          </div>
        </div>

        <TeamPhotos />

        {/* Hashtags */}
        <p className="flex-1 text-[16px] font-bold leading-[24px] tracking-[0.5px] text-[#d4271d] whitespace-pre-wrap">
          {hashtags}
        </p>
      </div>

      {/* Gold divider */}
      <div className="h-px w-full bg-[#ffea9e]" />

      {/* Footer */}
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-[4px]">
          <span className="text-[24px] font-bold leading-[32px] text-[#00101a]">{hearts}</span>
          <div className="relative size-[32px] overflow-hidden">
            <Image alt="" src="/kudos/icon-heart.svg" fill className="object-contain" unoptimized />
          </div>
        </div>
        <div className="flex items-center gap-[4px] overflow-hidden rounded-[4px] p-[16px]">
          <span className="text-[16px] font-bold leading-[24px] text-[#00101a]">Copy Link</span>
          <div className="relative size-[24px] overflow-hidden">
            <Image alt="" src="/kudos/icon-link.svg" fill className="object-contain" unoptimized />
          </div>
        </div>
      </div>
    </div>
  );
}
