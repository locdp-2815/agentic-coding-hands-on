/** Shared section header: caption, divider rule, large title (mms_C1 / mms_D2). */
export function SectionHeader({ caption, title }: { caption: string; title: string }) {
  return (
    <div className="flex flex-col gap-3 md:gap-4">
      <p className="text-sm font-light text-foreground/70 md:text-2xl md:font-bold md:text-foreground">{caption}</p>
      <div className="border-t border-[var(--divider)]" />
      <h2 className="text-2xl font-normal text-foreground md:text-[57px] md:font-normal md:leading-[64px] md:tracking-[-0.25px] md:text-brand">
        {title}
      </h2>
    </div>
  );
}
