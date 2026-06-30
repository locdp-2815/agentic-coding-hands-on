"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "@/src/components/home/icons";
import { HighlightKudoCard, type KudoCardData } from "./highlight-kudo-card";

// Mock data sourced verbatim from the Figma design. 5 cards, same content per design.
const KUDO_TEMPLATE: KudoCardData = {
  senderAvatar: "/kudos/avatar-sender.png",
  senderName: "Huỳnh Dương Xuân Nhật",
  senderDept: "CECV10",
  senderRank: "rising",
  receiverAvatar: "/kudos/avatar-receiver.png",
  receiverName: "Huỳnh Dương Xuân Nhật",
  receiverDept: "CECV10",
  receiverRank: "legend",
  timestamp: "10:00 - 10/30/2025",
  category: "IDOL GIỚI TRẺ",
  message: "Cảm ơn người em bình thường nhưng phi thường :D Cảm ơn sự chăm chỉ, cần mẫn của em đã tạo động lực rất...",
  hashtags: "#Dedicated #Inspring #Dedicated #Inspring #Dedicated  #Inspring...",
  hearts: "1.000",
};
const TOTAL = 5;
const KUDO_DATA: KudoCardData[] = Array.from({ length: TOTAL }, () => KUDO_TEMPLATE);

// ---------------------------------------------------------------------------
// Left / Right circular nav buttons flanking the carousel
// ---------------------------------------------------------------------------
function CarouselNavButton({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={direction === "left" ? "Previous kudo" : "Next kudo"}
      onClick={onClick}
      className="relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded p-[10px] hover:bg-white/5 transition-colors"
    >
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src={direction === "left" ? "/kudos/nav-left.svg" : "/kudos/nav-right.svg"}
          alt=""
          fill
          className="object-contain"
        />
      </div>
    </button>
  );
}

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------
export function HighlightKudos() {
  const [activeIndex, setActiveIndex] = useState(1); // design shows index=1 as center

  const prev = () => setActiveIndex((i) => (i - 1 + TOTAL) % TOTAL);
  const next = () => setActiveIndex((i) => (i + 1) % TOTAL);

  // Indices for the three visible slots: left-peek, center, right-peek
  const leftIdx = (activeIndex - 1 + TOTAL) % TOTAL;
  const rightIdx = (activeIndex + 1) % TOTAL;

  return (
    <section className="flex flex-col gap-10 w-full">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-[1440px] px-[144px]">
        <div className="flex w-full flex-col gap-4">
          {/* Caption */}
          <p className="text-[24px] font-bold leading-8 text-white">
            Sun* Annual Awards 2025
          </p>
          {/* Divider */}
          <div className="h-px w-full bg-[var(--divider)]" />
          {/* Title row */}
          <div className="flex w-full items-center justify-between">
            <h2 className="text-[57px] font-bold leading-[64px] tracking-[-0.25px] text-brand whitespace-nowrap">
              HIGHLIGHT KUDOS
            </h2>
            {/* Filter pill buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="flex items-center gap-2 rounded border border-[var(--gold-border)] bg-[rgba(255,234,158,0.1)] p-4 text-white"
              >
                <span className="text-[16px] font-bold leading-6">Hashtag</span>
                <ChevronDown className="h-6 w-6 text-white" />
              </button>
              <button
                type="button"
                className="flex items-center gap-2 rounded border border-[var(--gold-border)] bg-[rgba(255,234,158,0.1)] p-4 text-white"
              >
                <span className="text-[16px] font-bold leading-6">Phòng ban</span>
                <ChevronDown className="h-6 w-6 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Carousel: center card full-opacity; side cards peek in dimmed ── */}
      <div className="relative w-full overflow-hidden">
        {/* Left gradient fade overlay */}
        <div
          className="pointer-events-none absolute left-0 top-0 z-10 h-full w-[400px]"
          style={{
            background:
              "linear-gradient(to right, var(--background) 50%, rgba(255,255,255,0))",
          }}
        />
        {/* Right gradient fade overlay */}
        <div
          className="pointer-events-none absolute right-0 top-0 z-10 h-full w-[400px]"
          style={{
            background:
              "linear-gradient(to left, var(--background) 50%, rgba(255,255,255,0))",
          }}
        />

        {/* Left nav arrow — sits over the left overlay */}
        <div className="absolute left-[80px] top-1/2 z-20 -translate-y-1/2">
          <CarouselNavButton direction="left" onClick={prev} />
        </div>
        {/* Right nav arrow — sits over the right overlay */}
        <div className="absolute right-[40px] top-1/2 z-20 -translate-y-1/2">
          <CarouselNavButton direction="right" onClick={next} />
        </div>

        {/* Rail: offset -96px so center card sits at viewport mid (1440/2 - 528/2 - 528 - 24) */}
        <div
          className="flex items-start gap-6 transition-transform duration-500 ease-in-out"
          style={{ transform: "translateX(-96px)", width: "max-content" }}
        >
          <HighlightKudoCard data={KUDO_DATA[leftIdx]} active={false} />
          <HighlightKudoCard data={KUDO_DATA[activeIndex]} active={true} />
          <HighlightKudoCard data={KUDO_DATA[rightIdx]} active={false} />
        </div>
      </div>

      {/* ── Pagination ──────────────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-[1440px] px-[144px]">
        <div className="flex items-center justify-center gap-8">
          {/* Prev */}
          <button
            type="button"
            aria-label="Previous page"
            onClick={prev}
            className="flex h-12 w-12 items-center justify-center rounded p-[10px] hover:bg-white/5 transition-colors"
          >
            <div className="relative h-full w-full overflow-hidden">
              <Image src="/kudos/pag-left.svg" alt="" fill className="object-contain" />
            </div>
          </button>

          {/* Page counter */}
          <p className="whitespace-nowrap leading-none tracking-[-0.25px]">
            <span className="text-[45px] font-bold leading-[52px] text-brand">
              {activeIndex + 1}
            </span>
            <span className="text-[28px] font-bold leading-9 text-[#999]">
              /{TOTAL}
            </span>
          </p>

          {/* Next */}
          <button
            type="button"
            aria-label="Next page"
            onClick={next}
            className="flex h-12 w-12 items-center justify-center rounded p-[10px] hover:bg-white/5 transition-colors"
          >
            <div className="relative h-full w-full overflow-hidden">
              <Image src="/kudos/pag-right.svg" alt="" fill className="object-contain" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
