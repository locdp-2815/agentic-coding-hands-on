import Image from "next/image";
import { PrelaunchCountdown } from "@/src/components/prelaunch/prelaunch-countdown";

/** Countdown / Prelaunch landing (Figma 2268:35127): keyvisual + centered countdown. */
export default function PrelaunchPage() {
  return (
    <div className="relative isolate min-h-dvh overflow-hidden bg-background">
      {/* Keyvisual artwork (50% opacity) + cover gradient */}
      <div className="absolute inset-0 -z-10">
        <Image src="/home/keyvisual.webp" alt="" fill priority sizes="100vw" className="-scale-x-100 object-cover object-center opacity-70" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(13.287deg, rgb(0,16,26) 15.477%, rgba(0,18,29,0.462) 52.132%, rgba(0,19,32,0) 63.414%)",
          }}
        />
      </div>

      <main className="flex min-h-dvh items-center justify-center px-6 py-24">
        <PrelaunchCountdown />
      </main>
    </div>
  );
}
