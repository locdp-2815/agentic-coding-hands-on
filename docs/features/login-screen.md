# Feature — Login Screen

**Route:** `/login`
**Visibility:** Public. Authenticated users are redirected to `/` on arrival.
**Design ref:** MoMorph fileKey `9ypp4enmFmdK3YAFJLIu6C`, screenId `8HGlvYGJWq`
**Locale support:** VN / EN / JA

## Purpose

Entry point for Sun* employees. Single sign-in method: Google OAuth, restricted to `@sun-asterisk.com` accounts. Unauthenticated users see the login UI; authenticated users never reach it (server-side redirect).

## Layout (top → bottom)

Full-bleed brand background (CSS gradient approximation of design asset — intentional placeholder).

1. **Header row** — Sun* Annual Awards logo (top-left) · Language selector (top-right): flag + locale code (`VN` default) + dropdown caret.
2. **Hero text** — "ROOT FURTHER" large display type.
3. **Description** — localized per active locale.
4. **Login button** — pill shape, "LOGIN With Google" label + Google logo icon. Primary CTA.
5. **Footer copyright** — localized copyright line.

## Localized strings

| Key | VI | EN |
|-----|----|----|
| Description | Bắt đầu hành trình của bạn cùng SAA 2025. Đăng nhập để khám phá! | Start your journey with SAA 2025. Log in to explore! |
| Copyright | Bản quyền thuộc về Sun* © 2025 | Copyright belongs to Sun* © 2025 |

JA translations present in `messages/ja.json`. Language selector on Login exposes VN / EN / JA.

## Behaviors

| Trigger | Behavior |
|---------|----------|
| Language selector click | Dropdown opens; select → `setLocale()` server action sets `NEXT_LOCALE` cookie; page re-renders with new locale. Default: VN. |
| Google button click | Calls `signIn('google')` OAuth flow. Button enters pending (spinner + disabled) until redirect. |
| Double-click | Second click ignored — `pending` state + `disabled` prop on the button. |
| Sign-in success (`@sun-asterisk.com`) | Auth.js redirects to `/`. |
| Sign-in failure / cancel / wrong domain / blocked account | Stays on `/login`, `?error=` param set; error message displayed. |
| Visit while already authenticated | Server-side `getSession()` check → `redirect("/")`. |
| Expired session | No auto-login; Login screen shown. |

## Key files

| File | Role |
|------|------|
| `app/login/page.tsx` | Page RSC — auth check + renders `LoginScreen` |
| `src/components/login/login-screen.tsx` | Full layout component |
| `src/components/login/google-login-button.tsx` | CTA with pending/disabled state |
| `src/components/i18n/language-selector.tsx` | Locale switcher (Client Component) |
| `src/lib/auth-actions.ts` | `signIn` / `signOut` server actions |
| `auth.ts` | `signIn` callback enforces domain restriction |

## Out of scope

- Real notification / profile data.
- Device pixel chrome (iOS status bar).
