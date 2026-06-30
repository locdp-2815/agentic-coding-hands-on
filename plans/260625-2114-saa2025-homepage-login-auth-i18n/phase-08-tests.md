# Phase 08 — Tests + Build Verification

**Priority**: P0 · **Status**: pending · **Track**: qa · **Depends**: 03-07

## Goal
Unit + component tests for logic-bearing code; clean build + lint.

## Steps
1. Test runner: Vitest + React Testing Library (jsdom). Add `test` script.
2. Unit tests:
   - `countdown.ts`: normal, single-digit 0-pad, reached/zero-state, invalid ISO fallback, timezone offset (ID-39/40/41/56/57/60).
   - auth `signIn` callback: accepts @sun-asterisk.com, rejects other domains + unverified (Login FUN_010/015).
   - role resolution from `ADMIN_EMAILS`.
   - locale: default vi, switch sets cookie.
3. Component tests:
   - `google-login-button`: disabled+spinner while pending, double-click guard.
   - `account-menu`: user vs admin options; keyboard Esc/Enter; click-outside (ID-30-38).
   - `award-card`: renders hash-anchor href; 2-line clamp.
   - `site-header`: logged-out hides bell/account; authed shows them (ID-1/11).
4. `npm run build` + `npm run lint` clean.

## Success criteria
- 100% of written tests pass. Build + lint green. No fake/stubbed assertions.

## Delegation
`tester` agent runs against final code; `debugger` if failures. Loop until green.
