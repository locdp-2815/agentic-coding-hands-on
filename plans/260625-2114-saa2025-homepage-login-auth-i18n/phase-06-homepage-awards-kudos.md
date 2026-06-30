# Phase 06 — Homepage Awards Grid + Kudos

**Priority**: P0 · **Status**: pending · **Track**: UI · **Depends**: 01, 04
Spec: `spec/homepage/spec.md` (C1, C2, D1, D2) · MoMorph `i87tDx10uM`

## Goal
Awards section (6-card responsive grid) + Sun* Kudos promo section.

## Steps
1. `src/lib/awards.ts`: static array of 6 categories `{ slug, titleKey, descKey, image }` — Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP.
2. `src/components/home/awards-section.tsx`: caption + title "Hệ thống giải thưởng" + subtitle + grid.
3. `src/components/home/award-card.tsx`: thumbnail (glow ring), title, desc (2-line clamp + ellipsis), "Chi tiết" link → `/awards-information#<slug>`. Hover lift+glow. Whole card clickable (image/title/Chi tiết) (ID-47-52).
4. Grid responsive: desktop 3-col, tablet/mobile 2-col, narrowest 1-col (ID-15/16).
5. `src/components/home/kudos-section.tsx`: label + title + description + "Chi tiết"→/kudos (ID-53) + KUDOS image.
6. Card thumbnails/images: export from MoMorph or tasteful placeholder matching design glow style.

## Success criteria
- 6 cards render; grid 3/2/1; hash-anchor links correct (ID-50/52); hover effect (ID-51).
- Kudos CTA navigates (ID-53). Localized text. Responsive.

## Delegation
`implementer` (momorph-implement-design), MoMorph Homepage refs.
