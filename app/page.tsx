import { Hero } from "@/src/components/home/hero";
import { RootFurtherContent } from "@/src/components/home/root-further-content";
import { AwardsSection } from "@/src/components/home/awards-section";
import { KudosSection } from "@/src/components/home/kudos-section";
import { HomeFooter } from "@/src/components/home/home-footer";
import { FloatButton } from "@/src/components/home/float-button";
import { BottomNav } from "@/src/components/home/bottom-nav";

/**
 * Homepage SAA — responsive: the [iOS] Home mobile layout below md, the desktop
 * "Homepage SAA" layout at md and up. One page at `/`.
 */
export default function Home() {
  return (
    <div className="relative min-h-dvh bg-background pb-24 md:pb-0">
      <main>
        <Hero />
        <RootFurtherContent />
        <AwardsSection />
        <KudosSection />
      </main>
      <HomeFooter />
      <FloatButton />
      <BottomNav />
    </div>
  );
}
