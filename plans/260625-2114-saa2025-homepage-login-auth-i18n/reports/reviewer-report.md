# Reviewer Report — SAA 2025 Homepage / Login / Auth / i18n

**Date:** 2026-06-25  
**Branch:** master  
**Build status:** passes (per brief)

---

## Scope

| Area | Files |
|------|-------|
| Auth | `auth.ts`, `src/lib/auth-policy.ts`, `src/lib/session.ts`, `src/lib/auth-actions.ts`, `app/api/auth/[...nextauth]/route.ts`, `types/next-auth.d.ts` |
| i18n | `i18n/request.ts`, `src/lib/locale.ts`, `src/lib/locale-actions.ts`, `messages/{vi,en,ja}.json` |
| Logic | `src/lib/countdown.ts`, `src/lib/awards.ts` |
| Components | `src/components/home/*`, `src/components/chrome/*`, `src/components/login/*`, `src/components/i18n/language-selector.tsx`, `src/components/ui/*`, `src/components/brand/sun-logo.tsx`, `src/components/providers.tsx`, `src/components/placeholder-page.tsx` |
| Pages | `app/layout.tsx`, `app/page.tsx`, `app/login/page.tsx`, `app/{awards-information,kudos,about,profile,admin}/page.tsx`, `app/globals.css` |
| Config | `.env.example`, `.gitignore`, `next.config.ts` |

---

## Overall Assessment

Solid, well-structured implementation. Auth domain restriction is correctly enforced server-side. Route gating, JWT role assignment, i18n cookie switching, and countdown logic are all correct. No secrets committed. A handful of low/medium issues to address before production launch.

---

## Critical Issues

None.

---

## High Priority

### H1 — JWT `role` re-computed on every token refresh (no `trigger` guard)

**File:** `auth.ts` line 21-24  
**Issue:** The `jwt` callback re-derives `token.role` from `token.email` on every access (every request), including the initial sign-in. This is fine as long as `ADMIN_EMAILS` env is static, but if the admin list is updated at runtime (redeploy) the user must re-sign-in for the role to update — currently no session invalidation or revalidation mechanism exists. More critically, `roleForEmail` reads `process.env.ADMIN_EMAILS` on every call; if the env changes between deploys, an in-flight JWT continues with the old role until expiry (7 days). This is architecturally acceptable if the operator knows to wait out the JWT TTL, but it is not documented anywhere in the codebase.

**Impact:** An ex-admin whose email was removed from `ADMIN_EMAILS` retains admin access for up to 7 days after the env change.

**Fix:** Document the 7-day lag behavior in `.env.example` comment and `auth.ts` comment. If near-real-time revocation is required, add a `trigger === "update"` guard or lower `maxAge` for admin tokens. No code change is strictly required for the current spec, but the risk should be acknowledged.

---

### H2 — Avatar `<img>` loads from untrusted Google URL without Next.js image optimization or domain allowlist

**File:** `src/components/chrome/account-menu.tsx` line 13  
**Issue:** The Google profile picture URL is rendered via a raw `<img>` tag (not `next/image`). The ESLint comment suppresses the `@next/next/no-img-element` warning. Google avatar URLs are controlled by Google and point to `lh3.googleusercontent.com` — this is a known, stable domain, so the actual security risk is low. However, without `next/image` there is no automatic Content Security Policy integration, and if images config is ever tightened, this will silently stop working.

**Impact:** Minor security/policy risk; no immediate breakage.

**Fix:** Switch to `next/image` and add `lh3.googleusercontent.com` to `next.config.ts` `images.remotePatterns`, OR document why raw `<img>` is deliberately chosen here.

---

## Medium Priority

### M1 — Locale cookie missing `httpOnly: true`

**File:** `src/lib/locale-actions.ts` line 14  
**Issue:** `NEXT_LOCALE` cookie is set without `httpOnly: true`. Locale is not sensitive data, but best practice is to set `httpOnly` on any cookie set from server actions. Without it, the cookie is readable by JavaScript (though not a security issue for a locale cookie).

**Fix:** Add `httpOnly: false` (explicit) or just note it is intentionally readable for client-side awareness. Not a security risk for locale data, but worth being deliberate.

---

### M2 — `email_verified` check only guards `false`, not `undefined`

**File:** `auth.ts` line 19  
```ts
return isAllowedEmail(profile?.email) && verified !== false;
```
If Google's OAuth profile omits `email_verified` entirely (unusual but possible for certain OAuth scopes or non-standard providers added later), `verified` will be `undefined`, and `undefined !== false` is `true`, so the check passes. Currently only Google is configured and Google always returns `email_verified: true` for standard scopes, so this is not exploitable now. However, if a second provider is added in the future without a verified field, the check silently passes.

**Fix:** Consider `verified === true` instead of `verified !== false`:
```ts
return isAllowedEmail(profile?.email) && verified !== false;
// → safer:
return isAllowedEmail(profile?.email) && verified === true;
```
Or add a comment explaining the design intent.

---

### M3 — `pad2` caps at `"99"` visually but days can exceed 99

**File:** `src/lib/countdown.ts` line 40  
```ts
export function pad2(n: number): string {
  return String(Math.max(0, n)).padStart(2, "0");
}
```
Comment says "caps at 99 only visually; days can exceed". For an event >99 days away, the tile shows `"143"` (3 digits) which breaks the two-digit tile design. Given the event is Dec 26 2025 and the app is presumably live in 2025, this is unlikely to matter in practice but it is a known cosmetic bug for edge-case dates.

**Impact:** Visual only; no crash; countdown math is correct.

**Fix:** If days can realistically exceed 99, widen the tile or cap display at `99+`. If event is always < 100 days away when the site goes live, add a comment.

---

### M4 — `NotificationBell` misuses `comingSoon` i18n key for unread count text

**File:** `src/components/chrome/notification-bell.tsx` line 33  
```ts
{hasUnread ? `${unreadCount} ${t("comingSoon")}` : t("placeholder.body")}
```
When `unreadCount > 0`, the panel shows e.g. "3 Coming soon" which makes no sense. This is a placeholder, but the copy is confusing. It should either say "N unread notifications" or just the placeholder body in both cases.

**Impact:** UI text quality; no functional impact (unreadCount is always 0 per current usage).

---

### M5 — `AwardsInformationPage` anchor sections have `aria-hidden`

**File:** `app/awards-information/page.tsx` line 14  
```tsx
<section key={slug} id={slug} className="scroll-mt-28" aria-hidden />
```
Anchor targets for award card hash links are marked `aria-hidden`. This hides them from screen readers entirely. Since these are scroll targets (empty placeholder sections), `aria-hidden` is acceptable for the placeholder phase, but once real content is added they must have accessible content and the attribute must be removed.

**Impact:** Accessibility gap on placeholder page; acceptable for current phase.

---

## Low Priority

### L1 — `Countdown` reads `process.env.NEXT_PUBLIC_EVENT_DATETIME` at module level

**File:** `src/components/home/countdown.tsx` line 7  
```ts
const target = parseEventDate(process.env.NEXT_PUBLIC_EVENT_DATETIME);
```
Module-level constant means the value is captured at bundle time (correct for `NEXT_PUBLIC_*`). This is intentional and correct. But if the env is not set in local dev, `target` is `null` and the countdown shows `00 00 00` with no "Coming soon" — which is the specified fallback per spec (ID-60). No issue, just noting the behavior is intentional.

---

### L2 — `setLocale` server action does `revalidatePath("/", "layout")` only

**File:** `src/lib/locale-actions.ts` line 18  
`revalidatePath("/", "layout")` revalidates all layouts/pages under `/`. This is correct for a cookie-based locale switch. However, the Next.js docs note that `revalidatePath` in Server Actions triggers a full router cache purge on the next navigation rather than an immediate re-render. The `useTransition` in `LanguageSelector` covers the pending state, but the page re-render actually happens on the next request (router refresh). This matches the documented behavior, so it is correct — just worth noting for anyone debugging "why doesn't the locale change instantly on the same render?"

---

### L3 — `Dropdown` close-on-click uses `mousedown` but also triggers on the trigger button itself

**File:** `src/components/ui/dropdown.tsx` lines 26-31  
The outside-click handler fires on `mousedown`. The trigger button is inside `rootRef`, so clicking the trigger button while open correctly keeps the menu open (the `onClick` then toggles it closed). Behavior is correct but subtle — a future contributor could break it by moving the trigger outside the ref. Low-risk, no change needed.

---

### L4 — `vi.json` has untranslated nav keys (`aboutSaa`, `awardsInfo`, `kudos`)

**File:** `messages/vi.json` lines 9-12  
```json
"aboutSaa": "About SAA 2025",
"awardsInfo": "Awards Information",
"kudos": "Sun* Kudos",
```
Three nav keys in `vi.json` are in English (same as `en.json`). This may be intentional (brand names / proper nouns kept in English) or oversight. The spec shows Vietnamese UI but doesn't specify whether nav link text is localized. Worth confirming with the design team.

---

### L5 — No `middleware.ts` — relying entirely on page-level `requireAuth`/`requireAdmin`

No `middleware.ts` exists in the project root. Auth gating is done in page-level RSCs via `requireAuth`/`requireAdmin`. This matches the review brief constraint ("no reliance on middleware for auth") and is correct for App Router. Just confirming: without middleware, direct fetches to `/_next/data/*` prefetch routes are also gated server-side because the RSC itself calls `requireAuth`. No bypass path identified.

---

## Edge Cases Scouted

| Item | Status |
|------|--------|
| Non-sun-asterisk email signs in via crafted OAuth request | Blocked by `signIn` callback in `auth.ts` — `isAllowedEmail` checks `@sun-asterisk.com` suffix on the Google-verified `profile.email`, not `token.email`. Cannot be bypassed client-side. |
| Role spoofing via JWT manipulation | JWT is signed with `AUTH_SECRET`; role is re-derived from `token.email` on every request, not stored as user-supplied input. Cannot be spoofed without knowing `AUTH_SECRET`. |
| `/admin` accessed by `user` role | `requireAdmin` redirects to `/`. Non-admin cannot reach admin page. |
| `/profile` accessed unauthenticated | `requireAuth` redirects to `/login`. Correct. |
| Countdown with missing env | `parseEventDate(undefined)` returns `null`; `computeRemaining` returns `valid:false`; UI shows `00 00 00`, `showComingSoon = false`. Correct fallback. |
| Countdown with invalid string | Same path — `new Date("garbage").getTime()` is `NaN`, returns `null`. Correct. |
| Locale cookie with unsupported value | `isSupportedLocale` guard in both `i18n/request.ts` and `locale-actions.ts` falls back to `DEFAULT_LOCALE`. Correct. |
| Login page visited while authenticated | `getSession()` → `redirect("/")`. Correct (TC_ACC_002). |
| Awards hash anchor on placeholder page | `id={slug}` sections exist in `awards-information/page.tsx` for all 6 slugs. Hash links work. |
| Double-click on Google login button | `pending` state + `disabled` prop prevents second `startTransition` call. Correct (FUN_008). |

---

## Positive Observations

- Domain restriction is enforced at the right level (`signIn` callback on `profile.email`, not on client-supplied data). `hd` param is correctly described as a hint only, not the gate.
- Role derivation re-checks email on every JWT rotation — no stale role stored in token.
- `isAllowedEmail` is a pure function — easy to unit-test and already tested.
- `"use server"` files export only async functions. Server/client boundary is clean throughout.
- `requireAuth`/`requireAdmin` are thin wrappers — easy to audit, no side effects.
- Countdown is client-only (avoids hydration mismatch from server/client time difference).
- `setLocale` validates locale before writing cookie — no arbitrary cookie injection.
- `.env.example` has only empty placeholders; `.gitignore` correctly excludes `.env*` but allows `.env.example`.
- No secrets found in any reviewed file.
- All files are well under 200 LOC. No dead code.
- `next.config.ts` is minimal and correct; next-intl plugin configured correctly.

---

## Recommended Actions (Prioritized)

1. **(H1)** Add comment to `auth.ts` and `.env.example` documenting the 7-day JWT TTL / admin revocation lag. Optionally lower `maxAge` for admin sessions.
2. **(H2)** Switch avatar `<img>` to `next/image` with `remotePatterns` for `lh3.googleusercontent.com`, or justify raw `<img>` in a comment.
3. **(M2)** Change `verified !== false` → `verified === true` in `auth.ts` signIn callback.
4. **(M4)** Fix `NotificationBell` copy — replace the "N comingSoon" interpolation with a sensible placeholder string.
5. **(L4)** Confirm with design whether VN nav link text should be localized or intentionally English (brand names).

---

## Unresolved Questions

1. Are nav links (`aboutSaa`, `awardsInfo`, `kudos`) intentionally left untranslated in `vi.json` and `ja.json`? (L4)
2. Is a near-real-time admin revocation requirement in scope? If yes, H1 needs a code change; if no, a comment suffices.
3. `NotificationBell` always receives `unreadCount={0}` — is the `hasUnread` branch ever reachable in the current feature set? If not, the branch can be removed until the notification backend is built.
