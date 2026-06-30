# Feature — Countdown / Prelaunch

**Route:** `/prelaunch` (public)
**Design ref:** Figma fileKey `9ypp4enmFmdK3YAFJLIu6C`, node `2268:35127` ("Countdown - Prelaunch page").

## Purpose

Full-screen prelaunch landing: the SAA 2025 keyvisual artwork under a dark gradient with a centered live countdown to the event. No header/footer/nav — countdown only.

## Structure

```
Keyvisual (reused /home/keyvisual.webp, flipped, opacity 70) + cover gradient
PrelaunchCountdown — "Sự kiện sẽ bắt đầu sau" heading + large DAYS/HOURS/MINUTES
```

- Background reuses the home keyvisual (same Figma source art); flipped horizontally (`-scale-x-100`) so the ribbon reads on the right as in the design. Root is `isolate` so the `-z-10` layer sits above the page background.
- Countdown reuses `src/lib/countdown.ts` (`parseEventDate` / `computeRemaining` / `pad2`); target = `NEXT_PUBLIC_EVENT_DATETIME`. Large frosted gold-bordered LCD cells (`.lcd-cell`), responsive (smaller on mobile).

## Key files

| File | Role |
|------|------|
| `app/prelaunch/page.tsx` | Page — keyvisual + cover + centered countdown |
| `src/components/prelaunch/prelaunch-countdown.tsx` | Heading + live countdown (Client Component) |
| `messages/*.json` | `home.prelaunch.heading` (vi/en/ja); labels reuse `home.countdown.*` |

## Notes

- The 7-segment digits use a monospace approximation (design font "Digital Numbers" not bundled) — same approach as the home/awards countdowns.
