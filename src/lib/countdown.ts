/** Remaining time broken into whole days/hours/minutes. */
export type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  /** True once the target has been reached/passed. */
  reached: boolean;
  /** False when the configured datetime is missing or unparseable. */
  valid: boolean;
};

const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

/** Parse an ISO-8601 datetime; returns null for missing/invalid input. */
export function parseEventDate(iso?: string | null): Date | null {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Compute remaining time from `now` to `target`. Invalid target ⇒ valid:false. */
export function computeRemaining(now: Date, target: Date | null): Remaining {
  if (!target) return { days: 0, hours: 0, minutes: 0, reached: false, valid: false };

  const diff = target.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, reached: true, valid: true };

  return {
    days: Math.floor(diff / DAY),
    hours: Math.floor((diff % DAY) / HOUR),
    minutes: Math.floor((diff % HOUR) / MIN),
    reached: false,
    valid: true,
  };
}

/** Zero-pad to two digits (caps at 99 only visually; days can exceed). */
export function pad2(n: number): string {
  return String(Math.max(0, n)).padStart(2, "0");
}
