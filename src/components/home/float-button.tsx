import { PenIcon, KudosLogoIcon } from "@/src/components/home/icons";

/**
 * Floating Kudos quick-action (mms_6): yellow pill anchored bottom-right —
 * above the tab bar on mobile, at the content edge on desktop. Placeholder.
 */
export function FloatButton() {
  return (
    <button
      type="button"
      aria-label="Create kudos"
      className="gold-glow fixed bottom-24 right-5 z-50 flex h-12 items-center gap-1.5 rounded-full bg-brand px-4 text-[var(--ink)] transition-transform hover:scale-105 md:bottom-10 md:right-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <PenIcon className="h-5 w-5" />
      <span className="text-lg font-bold text-[var(--ink)]/40">/</span>
      <KudosLogoIcon className="h-5 w-5" />
    </button>
  );
}
