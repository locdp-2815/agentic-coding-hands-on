"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

/** Floating quick-action widget, fixed bottom-right (Homepage item 6 / ID-54). */
export function WidgetButton() {
  const t = useTranslations("home.widget");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-6 right-6 z-50">
      {open && (
        <div role="menu" className="mb-3 w-44 rounded-xl border border-border bg-surface p-2 shadow-xl">
          <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-muted">
            {t("menuTitle")}
          </p>
        </div>
      )}
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t("menuTitle")}
        onClick={() => setOpen((v) => !v)}
        className="flex h-16 w-[105px] items-center justify-center gap-1.5 rounded-full bg-brand text-[#1a1206] shadow-lg transition-transform hover:scale-[1.03]"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4 20l4-1 11-11-3-3L5 16l-1 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <span className="text-lg font-light">/</span>
        <span className="text-sm font-bold">S*</span>
      </button>
    </div>
  );
}
