import Image from "next/image";

// Gift icon
function GiftIcon() {
  return (
    <div className="relative size-[24px] overflow-hidden">
      <Image alt="" src="/kudos/icon-gift.svg" fill className="object-contain" unoptimized />
    </div>
  );
}

// Fire/x2 image used for the hearts row
function FireX2() {
  return (
    <div className="flex items-center">
      {/* Flame image (image-35 from design) */}
      <div className="relative h-[40px] w-[34px]">
        <Image
          alt=""
          src="/kudos/image-35.png"
          fill
          className="object-contain"
          unoptimized
        />
      </div>
      {/* x2 text overlaid */}
      <span className="ml-[3px] text-[17.5px] font-bold leading-[23px] text-white">x2</span>
    </div>
  );
}

interface StatRowProps {
  label: string;
  value: string;
  extra?: React.ReactNode;
}

function StatRow({ label, value, extra }: StatRowProps) {
  return (
    <div className="flex w-full items-center justify-between">
      <p className="text-[22px] font-bold leading-[28px] text-white whitespace-nowrap">{label}</p>
      <div className="flex items-center gap-[4px]">
        {extra}
        <p className="w-[80px] text-right text-[32px] font-bold leading-[40px] text-[#ffea9e]">
          {value}
        </p>
      </div>
    </div>
  );
}

interface SunnerRowProps {
  name: string;
  reward: string;
  avatarSrc: string;
}

function SunnerRow({ name, reward, avatarSrc }: SunnerRowProps) {
  return (
    <div className="flex w-full items-center gap-[8px]">
      <div className="relative size-[64px] shrink-0 overflow-hidden rounded-full">
        <Image alt={name} src={avatarSrc} fill className="object-cover" unoptimized />
      </div>
      <div className="flex flex-col gap-[2px]">
        <p className="text-[22px] font-bold leading-[28px] text-[#ffea9e]">{name}</p>
        <p className="text-[16px] font-bold leading-[24px] tracking-[0.15px] text-white whitespace-nowrap">
          {reward}
        </p>
      </div>
    </div>
  );
}

const SUNNER_ROWS: SunnerRowProps[] = Array.from({ length: 5 }, () => ({
  name: "Huỳnh Dương Xuân",
  reward: "Nhận được 1 áo phông SAA",
  avatarSrc: "/kudos/avatar-stats.png",
}));

export function KudosStatsPanel() {
  return (
    <div className="flex w-[422px] shrink-0 flex-col gap-[24px]">
      {/* Panel 1: Thống kê tổng quát */}
      <div className="w-full rounded-[17px] border border-[#998c5f] bg-[#00070c] p-[24px]">
        <div className="flex w-[374px] flex-col gap-[16px]">
          <StatRow label="Số Kudos bạn nhận được:" value="25" />
          <StatRow label="Số Kudos bạn đã gửi:" value="25" />

          {/* Hearts row with fire x2 badge */}
          <div className="flex w-full items-center justify-between">
            <p className="text-[22px] font-bold leading-[28px] text-white whitespace-nowrap">
              Số tim bạn nhận được:
            </p>
            <div className="flex items-center gap-[4px]">
              <FireX2 />
              <p className="w-[80px] text-right text-[32px] font-bold leading-[40px] text-[#ffea9e]">
                25
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-[#2e3940]" />

          <StatRow label="Số Secret Box bạn đã mở:" value="25" />
          <StatRow label="Số Secret Box chưa mở:" value="25" />

          {/* Open Secret Box button */}
          <button className="flex w-full items-center justify-center gap-[8px] rounded-[8px] bg-[#ffea9e] px-[16px] py-[16px]">
            <span className="text-[22px] font-bold leading-[28px] text-[#00101a]">
              Mở Secret Box
            </span>
            <GiftIcon />
          </button>
        </div>
      </div>

      {/* Panel 2: 10 SUNNER NHẬN QUÀ MỚI NHẤT */}
      <div className="w-full rounded-[17px] border border-[#998c5f] bg-[#00070c] py-[24px] pl-[24px] pr-[16px]">
        <div className="flex flex-col gap-[16px]">
          {/* Panel title */}
          <div className="w-full text-center text-[#ffea9e]">
            <p className="text-[22px] font-bold leading-[28px]">10 SUNNER NHẬN QUÀ</p>
            <p className="text-[22px] font-bold leading-[28px]">MỚI NHẤT</p>
          </div>

          {/* List + scroll indicator */}
          <div className="flex w-full items-start gap-[16px]">
            <div className="flex flex-1 flex-col gap-[16px]">
              {SUNNER_ROWS.map((row, i) => (
                <SunnerRow key={i} {...row} />
              ))}
            </div>
            {/* Vertical scroll track */}
            <div className="h-[245px] w-[2px] shrink-0 rounded-[8px] bg-[#999]" />
          </div>
        </div>
      </div>
    </div>
  );
}
