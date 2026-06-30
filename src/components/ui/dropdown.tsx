"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type DropdownProps = {
  /** Trigger content (rendered inside an accessible button). */
  trigger: ReactNode;
  children: ReactNode;
  align?: "left" | "right";
  /** Accessible label for the trigger button. */
  label: string;
  triggerClassName?: string;
};

/**
 * Accessible dropdown: toggle on click, close on outside-click and Esc,
 * open via Enter/Space on the trigger (native button behaviour).
 * Covers Homepage test cases ID-30 through ID-35.
 */
export function Dropdown({ trigger, children, align = "right", label, triggerClassName }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
        className={triggerClassName}
      >
        {trigger}
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute top-[calc(100%+0.5rem)] z-50 min-w-44 rounded-xl border border-border bg-surface p-1 shadow-xl ${
            align === "right" ? "right-0" : "left-0"
          }`}
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  );
}

/** A single menu item (button-style) used inside a Dropdown. */
export function DropdownItem({
  children,
  onSelect,
}: {
  children: ReactNode;
  onSelect?: () => void;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onSelect}
      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-foreground/90 hover:bg-white/5"
    >
      {children}
    </button>
  );
}
