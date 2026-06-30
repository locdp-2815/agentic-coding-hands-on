# Plan — SAA 2025: Homepage + Login (Google Auth + i18n)

Build the SAA 2025 web app: a domain-restricted Google login, a full public Homepage, shared
auth-aware chrome, VN/EN/JA localization, and placeholder routes for not-yet-built pages.

- **Stack**: Next.js 16.2.9 (App Router) · React 19.2 · Tailwind v4 · Auth.js v5 · next-intl
- **Spec**: `spec/login-screen/spec.md`, `spec/homepage/spec.md`, `spec/system/{architecture,permissions}.md`
- **Clarifications**: `clarifications.md`
- **Design**: MoMorph file `9ypp4enmFmdK3YAFJLIu6C` — Login `8HGlvYGJWq`, Homepage `i87tDx10uM`

## Key architecture calls
- Auth gating via `await auth()` in layouts/pages (NO middleware/proxy) — safe on Next 16.
- next-intl **cookie-based** locale (no `[locale]` URL prefix). Locales vi(default)/en/ja.
- Countdown target from `NEXT_PUBLIC_EVENT_DATETIME` (ISO-8601); pure helper + minute tick.

## Phases
| # | Phase | Status | Track | Depends |
|---|-------|--------|-------|---------|
| 01 | Foundation & i18n | ✅ done | infra | — |
| 02 | Auth (Auth.js Google + roles) | ✅ done | infra | 01 |
| 03 | Login screen UI | ✅ done | UI | 01,02 |
| 04 | App chrome (Header/Footer/Widget) | ✅ done | UI | 01,02 |
| 05 | Homepage hero + countdown + content | ✅ done | UI | 01,04 |
| 06 | Homepage awards grid + Kudos | ✅ done | UI | 01,04 |
| 07 | Placeholder routes + route gating | ✅ done | infra | 02 |
| 08 | Tests + build verification | ✅ done | qa | 03-07 |
| 09 | Integration, responsive QA, deliver | ✅ done | qa | 08 |

**Verification:** `npm run build` ✓ · `npx tsc --noEmit` ✓ · 15/15 vitest ✓ · eslint (app/src) ✓ · reviewer DONE_WITH_CONCERNS (0 critical; H1 documented, H2/M2/M4 fixed).

## Definition of done
- Both screens faithful to design + responsive; all listed test-case behaviors satisfied or covered by tests.
- `npm run build` + `npm run lint` clean; unit tests pass (countdown, locale, auth callbacks, roles).
- No secrets committed; `.env.example` + README setup present. No broken links.

## Detail
See `phase-01..09-*.md`.
