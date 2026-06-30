import Image from "next/image";
import { HomeHeader } from "@/src/components/home/home-header";
import { KudosActionBar } from "@/src/components/kudos/kudos-action-bar";

/**
 * Top banner (Keyvisual + mms_A_KV Kudos + Button chuc nang): brand key-visual
 * art with the header overlaid, the "Hệ thống ghi nhận và cảm ơn / KUDOS"
 * wordmark, and the two function pills.
 */
export function KudosKeyvisual() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Key-visual artwork + legibility scrims (covers the top band). */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[512px]">
        <Image src="/home/keyvisual.webp" alt="" fill priority sizes="100vw" className="object-cover object-top" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to top right, #00101a 18%, rgba(0,16,26,0.55) 42%, rgba(0,16,26,0) 72%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
      </div>

      <HomeHeader active="kudos" />

      <div className="mx-auto w-full max-w-[1440px] px-[144px]">
        {/* mms_A_KV Kudos — title + KUDOS wordmark. */}
        <div className="flex flex-col gap-[10px] pt-24">
          <p className="text-4xl font-bold leading-[44px] text-brand">
            Hệ thống ghi nhận và cảm ơn
          </p>
          <div className="flex items-center gap-3">
            <Image src="/home/logo.png" alt="" width={1517} height={1427} priority className="h-[88px] w-auto" />
            <span className="text-[104px] font-bold leading-none tracking-[-0.07em] text-[#dbd1c1]">
              KUDOS
            </span>
          </div>
        </div>

        {/* Button chuc nang. */}
        <div className="pt-16">
          <KudosActionBar />
        </div>
      </div>
    </section>
  );
}
