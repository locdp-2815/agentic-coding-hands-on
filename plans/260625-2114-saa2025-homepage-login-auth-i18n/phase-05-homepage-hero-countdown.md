# Phase 05 — Homepage Hero + Countdown + Root Further

**Priority**: P0 · **Status**: pending · **Track**: UI · **Depends**: 01, 04
Spec: `spec/homepage/spec.md` (3.5, B1-B4) · MoMorph `i87tDx10uM`

## Goal
Hero with live countdown, event info, CTAs, and the Root Further content block.

## Steps
1. `app/page.tsx` (Server Component, public): composes Header + sections + Footer.
2. `src/lib/countdown.ts` (pure): `parseEventDate(iso)`, `computeRemaining(now, target)` → `{days,hours,minutes,reached,valid}`, 0-pad helper. Unit-tested.
3. `src/components/home/countdown.tsx` (client): reads `NEXT_PUBLIC_EVENT_DATETIME`, ticks each minute (`setInterval`), renders DAYS/HOURS/MINUTES tiles; invalid → fallback; reached → 00s + signal parent to hide "Coming soon".
4. `src/components/home/hero.tsx`: ROOT FURTHER title, "Coming soon" (toggled), countdown, event-info block, CTA buttons (ABOUT AWARDS→/awards-information, ABOUT KUDOS→/kudos), root background.
5. `src/components/home/root-further-content.tsx`: decorative bg typography + paragraphs + quote (localized).

## Success criteria
- Countdown env-driven, minute tick (ID-39), 0-pad (ID-40), zero-state hides "Coming soon" (ID-41/42), invalid fallback no crash (ID-60), correct calc (ID-56/57).
- CTAs navigate; hover state on ABOUT AWARDS (ID-44-46). Responsive.

## Delegation
`implementer` (momorph-implement-design) for hero visuals; countdown logic is plain TS (orchestrator/implementer).
