"use client";

import { useEffect, useState } from "react";
import { AWARD_DETAILS } from "@/src/lib/award-details";
import { TargetIcon } from "@/src/components/home/icons";

/** Sticky category menu (mms_C) with scroll-spy highlighting. Desktop only. */
export function AwardMenu() {
  const [active, setActive] = useState(AWARD_DETAILS[0].slug);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const d of AWARD_DETAILS) {
      const el = document.getElementById(d.slug);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-24 hidden shrink-0 flex-col gap-4 self-start md:flex">
      {AWARD_DETAILS.map((d) => {
        const on = active === d.slug;
        return (
          <a
            key={d.slug}
            href={`#${d.slug}`}
            aria-current={on ? "true" : undefined}
            className={`flex items-center gap-1 whitespace-pre p-4 text-sm font-bold leading-5 transition-colors ${
              on ? "border-b border-brand text-brand [text-shadow:0_0_6px_#fae287]" : "text-foreground hover:text-brand"
            }`}
          >
            <TargetIcon className="h-6 w-6 shrink-0" />
            {d.menuLabel}
          </a>
        );
      })}
    </nav>
  );
}
