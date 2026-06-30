type Props = { className?: string; withText?: boolean };

/**
 * Sun* Annual Awards brand mark — stylized flame swoosh + wordmark.
 * Approximates the design logo; a real exported asset can replace this later.
 */
export function SunLogo({ className, withText = true }: Props) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <svg width="34" height="32" viewBox="0 0 34 32" fill="none" aria-hidden="true">
        <path
          d="M8 26C8 14 16 4 30 3C20 8 18 14 24 18C18 19 14 23 8 26Z"
          fill="#E8312A"
        />
        <path d="M4 29C8 21 14 18 22 17C15 21 12 25 10 30C8 30 6 30 4 29Z" fill="#F5A623" />
      </svg>
      {withText && (
        <span className="leading-none">
          <span className="block text-[11px] font-bold tracking-wide text-foreground">
            Sun<span className="text-brand">*</span> Annual
          </span>
          <span className="block text-[11px] font-bold tracking-wide text-foreground">Awards</span>
        </span>
      )}
    </span>
  );
}
