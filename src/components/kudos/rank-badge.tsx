import Image from "next/image";

export type RankBadge = "new-hero" | "rising-hero" | "super-hero" | "legend-hero";

function NewHeroBadge() {
  return (
    <div className="relative h-[19px] w-[109px] overflow-hidden rounded-[48px] border-[0.5px] border-[#ffea9e]">
      <div className="absolute inset-0 overflow-hidden">
        <Image alt="" src="/kudos/badge-bg.png" fill className="object-cover opacity-50" unoptimized />
      </div>
      <div className="absolute inset-0 bg-[rgba(9,36,50,0.5)]" />
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[11.4px] font-bold leading-[16px] text-white">
        New Hero
      </span>
    </div>
  );
}

function RisingHeroBadge() {
  return (
    <div className="relative h-[19px] w-[109px] overflow-hidden rounded-[48px] border-[0.5px] border-[#ffea9e]">
      <div className="absolute inset-0 overflow-hidden">
        <Image alt="" src="/kudos/badge-bg.png" fill className="object-cover opacity-50" unoptimized />
      </div>
      <div className="absolute inset-0 bg-[rgba(9,36,50,0.5)]" />
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[11.4px] font-bold leading-[16px]">
        <span className="text-[#cdff60]">Rising </span>
        <span className="text-white">Hero</span>
      </span>
    </div>
  );
}

function SuperHeroBadge() {
  return (
    <div className="relative h-[19px] w-[109px] overflow-hidden rounded-[48px] border-[0.5px] border-[#ffea9e]">
      <div className="absolute inset-0 overflow-hidden">
        <Image alt="" src="/kudos/badge-bg.png" fill className="object-cover opacity-50" unoptimized />
      </div>
      <div className="absolute inset-0 bg-[rgba(9,36,50,0.5)]" />
      <span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[11.6px] font-bold leading-[16px]"
        style={{ textShadow: "0px 0.4px 1.58px black" }}
      >
        <span className="text-[#ff6e60]">Super </span>
        <span className="text-white">Hero</span>
      </span>
    </div>
  );
}

function LegendHeroBadge() {
  return (
    <div className="relative h-[19px] w-[109px] overflow-hidden rounded-[48px] border-[0.5px] border-[#ffea9e]">
      <div className="absolute inset-0 overflow-hidden">
        <Image alt="" src="/kudos/legend-sparkle.png" fill className="object-cover mix-blend-screen" unoptimized />
      </div>
      <div className="absolute inset-0 overflow-hidden">
        <Image alt="" src="/kudos/badge-bg.png" fill className="object-cover opacity-20" unoptimized />
      </div>
      <span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[12.8px] font-bold leading-[17px]"
        style={{ textShadow: "0px 0px 1.3px white" }}
      >
        <span className="text-[#ffea9e]">Legend </span>
        <span className="text-white">Hero</span>
      </span>
    </div>
  );
}

export function RankBadgeComponent({ rank }: { rank: RankBadge }) {
  if (rank === "new-hero") return <NewHeroBadge />;
  if (rank === "rising-hero") return <RisingHeroBadge />;
  if (rank === "super-hero") return <SuperHeroBadge />;
  return <LegendHeroBadge />;
}
