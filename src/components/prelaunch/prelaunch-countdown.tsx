"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { computeRemaining, pad2, parseEventDate, type Remaining } from "@/src/lib/countdown";

const target = parseEventDate(process.env.NEXT_PUBLIC_EVENT_DATETIME);

/** One DAYS/HOURS/MINUTES unit — two large frosted LCD digit cells + label. */
function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-3 md:gap-[21px]">
      <div className="flex gap-2 md:gap-[21px]">
        {value.split("").map((digit, i) => (
          <span
            key={i}
            className="lcd-cell flex h-[72px] w-11 items-center justify-center font-mono text-4xl font-bold tabular-nums text-white md:h-[123px] md:w-[77px] md:text-7xl"
          >
            {digit}
          </span>
        ))}
      </div>
      <span className="text-xl font-bold text-white md:text-4xl">{label}</span>
    </div>
  );
}

/**
 * Prelaunch countdown (Figma 2268:35127): heading + large DAYS/HOURS/MINUTES.
 * Ticks each minute on client time; invalid/elapsed datetime ⇒ zero state.
 */
export function PrelaunchCountdown() {
  const t = useTranslations("home.countdown");
  const tp = useTranslations("home.prelaunch");
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const update = () => setRemaining(computeRemaining(new Date(), target));
    update();
    const id = setInterval(update, 60 * 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-center text-2xl font-bold leading-tight text-white md:text-4xl md:leading-[48px]">
        {tp("heading")}
      </p>
      <div className="flex items-center gap-5 md:gap-[60px]">
        <Unit value={pad2(remaining?.days ?? 0)} label={t("days")} />
        <Unit value={pad2(remaining?.hours ?? 0)} label={t("hours")} />
        <Unit value={pad2(remaining?.minutes ?? 0)} label={t("minutes")} />
      </div>
    </div>
  );
}
