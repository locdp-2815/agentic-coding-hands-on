import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

/** Diagonal arrow used on CTA buttons and "Chi tiết" links. */
export function ArrowUpRight(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function SearchIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </svg>
  );
}

export function BellIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.7 21a2 2 0 0 1-3.4 0" />
    </svg>
  );
}

export function HomeIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
    </svg>
  );
}

export function AwardIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <circle cx="12" cy="9" r="6" />
      <path d="M9 14.5 8 22l4-2 4 2-1-7.5" />
    </svg>
  );
}

export function KudosNavIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M21 11.5a8.5 8.5 0 0 1-12 7.5L3 21l2-6a8.5 8.5 0 1 1 16-3.5Z" />
      <path d="m12 8 1.2 2.4 2.6.4-1.9 1.8.4 2.6L12 14l-2.3 1.2.4-2.6-1.9-1.8 2.6-.4Z" />
    </svg>
  );
}

export function ProfileIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

export function PenIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" aria-hidden {...props}>
      <path d="M4 20l4-1L19 8l-3-3L5 16l-1 4Z" />
    </svg>
  );
}

/** Sun* lightning mark (red), used inside the floating Kudos action. */
export function KudosLogoIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="#E8312A" aria-hidden {...props}>
      <path d="M14 2 5 13h5l-1 9 10-12h-6l1-8Z" />
    </svg>
  );
}

/** Target / bullseye — award category + "name" rows. */
export function TargetIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" />
    </svg>
  );
}

/** Diamond — "Số lượng giải thưởng" row. */
export function DiamondIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M6 3h12l3 6-9 12L3 9z" />
      <path d="M3 9h18M9 3 6 9l6 12 6-12-3-6" />
    </svg>
  );
}

/** Certificate / license — "Giá trị giải thưởng" row. */
export function LicenseIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M9 13.8 7.5 21l4.5-2.4L16.5 21 15 13.8" />
    </svg>
  );
}

export function ChevronDown(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** Vietnam flag (red field, gold star) — inline so it renders on every platform. */
export function VnFlag(props: Props) {
  return (
    <svg viewBox="0 0 30 20" aria-hidden {...props}>
      <rect width="30" height="20" fill="#DA251D" />
      <path
        fill="#FF0"
        d="m15 4 1.76 5.42h5.7l-4.61 3.35 1.76 5.41L15 14.24l-4.61 3.34 1.76-5.41-4.61-3.35h5.7z"
      />
    </svg>
  );
}
