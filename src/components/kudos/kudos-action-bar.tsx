import { PenIcon, SearchIcon } from "@/src/components/home/icons";

/**
 * Function buttons row (mms_A.1 + Tìm kiếm sunner): a wide "give kudos" prompt
 * pill and a narrower "search Sunner" pill. Gold-bordered, translucent fill.
 */
export function KudosActionBar() {
  return (
    <div className="flex items-center gap-8">
      <button
        type="button"
        className="flex h-[72px] flex-1 items-center gap-4 rounded-full border border-[var(--gold-border)] bg-brand/10 px-4 text-base font-bold text-foreground transition-colors hover:bg-brand/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <PenIcon className="size-6 shrink-0 text-foreground" />
        Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai?
      </button>
      <button
        type="button"
        className="flex h-[72px] w-[381px] shrink-0 items-center gap-4 rounded-full border border-[var(--gold-border)] bg-brand/10 px-4 text-base font-bold text-foreground transition-colors hover:bg-brand/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <SearchIcon className="size-6 shrink-0 text-foreground" />
        Tìm kiếm profile Sunner
      </button>
    </div>
  );
}
