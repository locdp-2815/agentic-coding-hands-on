"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { computeRemaining, pad2, parseEventDate, type Remaining } from "@/src/lib/countdown";

const target = parseEventDate(process.env.NEXT_PUBLIC_EVENT_DATETIME);

/** One DAYS/HOURS/MINUTES unit: two frosted gold-bordered digit cells + label. */
function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 md:gap-3.5">
      <div className="flex gap-2 md:gap-3.5">
        {value.split("").map((digit, i) => (
          <span
            key={i}
            className="lcd-cell flex h-14 w-9 items-center justify-center font-mono text-3xl font-bold tabular-nums text-white md:h-[82px] md:w-[51px] md:text-5xl"
          >
            {digit}
          </span>
        ))}
      </div>
      <span className="text-lg font-bold text-foreground md:text-2xl">{label}</span>
    </div>
  );
}

/**
 * Live countdown to the configured event datetime. Mounts to client time to
 * avoid hydration drift, ticks each minute, 0-pads values, and hides the
 * "Coming soon" label at/after the target. Invalid datetime ⇒ graceful zero state.
 */
export function Countdown() {
  const t = useTranslations("home.countdown");
  const tc = useTranslations("common");
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const update = () => setRemaining(computeRemaining(new Date(), target));
    update();
    const id = setInterval(update, 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const showComingSoon = remaining ? remaining.valid && !remaining.reached : false;

  return (
    <div className="flex flex-col gap-3 md:gap-4">
      <p className={`text-sm font-bold tracking-wide text-foreground md:text-2xl ${showComingSoon ? "" : "invisible"}`}>
        {tc("comingSoon")}
      </p>
      <div className="flex items-start gap-4 md:gap-10">
        <Unit value={pad2(remaining?.days ?? 0)} label={t("days")} />
        <Unit value={pad2(remaining?.hours ?? 0)} label={t("hours")} />
        <Unit value={pad2(remaining?.minutes ?? 0)} label={t("minutes")} />
      </div>
    </div>
  );
}
