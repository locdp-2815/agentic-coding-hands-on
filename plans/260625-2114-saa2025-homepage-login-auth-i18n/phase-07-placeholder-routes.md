# Phase 07 — Placeholder Routes + Route Gating

**Priority**: P1 · **Status**: pending · **Track**: infra · **Depends**: 02
Spec: `spec/system/permissions.md`

## Goal
Real routes for linked pages so links resolve (no broken links), with auth gating where required.

## Steps
1. Shared `src/components/placeholder-page.tsx`: titled "Coming soon" panel within app chrome (Header/Footer).
2. Public placeholders: `app/awards-information/page.tsx` (honors `#slug` anchor target stubs), `app/kudos/page.tsx`, `app/about/page.tsx`.
3. `app/profile/page.tsx`: `await requireAuth()` then placeholder.
4. `app/admin/page.tsx`: `await requireAdmin()` then placeholder.
5. Confirm `/login` redirect-if-authed (P03) and `/` public.

## Success criteria
- All header/footer/card/CTA links resolve to a real page (ID-59 no broken links).
- `/profile` redirects anonymous → `/login`; `/admin` redirects non-admin → `/`.
- Awards Information page exposes anchor ids matching award slugs (so hash scroll works once content exists).

## Notes
Content is intentionally placeholder per scope decision.
