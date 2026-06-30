import type { Metadata } from "next";
import { KudosKeyvisual } from "@/src/components/kudos/kudos-keyvisual";
import { HighlightKudos } from "@/src/components/kudos/highlight-kudos";
import { SpotlightBoard } from "@/src/components/kudos/spotlight-board";
import { AllKudos } from "@/src/components/kudos/all-kudos";
import { HomeFooter } from "@/src/components/home/home-footer";

export const metadata: Metadata = {
  title: "Sun* Kudos — Live board",
  description: "Hệ thống ghi nhận và cảm ơn — Sun* Annual Awards 2025",
};

/**
 * Sun* Kudos — Live board (Figma "Sun* Kudos - Live board"). Desktop layout:
 * key-visual banner, HIGHLIGHT KUDOS carousel, SPOTLIGHT BOARD, ALL KUDOS feed
 * with stats sidebar, then the shared footer.
 */
export default function KudosPage() {
  return (
    <div className="relative min-h-dvh bg-background">
      <main className="flex flex-col gap-[120px] pb-[120px]">
        <KudosKeyvisual />
        <HighlightKudos />
        <SpotlightBoard />
        <AllKudos />
      </main>
      <HomeFooter />
    </div>
  );
}
