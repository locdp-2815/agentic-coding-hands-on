/**
 * Repeating board section header (mms_B.6 / mms_C.1): small "Sun* Annual Awards
 * 2025" caption, a thin divider rule, then a large gold display title.
 */
export function BoardSectionHeader({ title }: { title: string }) {
  return (
    <div className="flex w-full flex-col gap-4">
      <p className="text-2xl font-bold leading-8 text-foreground">
        Sun* Annual Awards 2025
      </p>
      <div className="h-px w-full bg-[var(--divider)]" />
      <h2 className="truncate text-[57px] font-bold leading-[64px] tracking-[-0.25px] text-brand">
        {title}
      </h2>
    </div>
  );
}
