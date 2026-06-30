# Permissions & Auth — SAA 2025

## Authentication

- **Provider**: Google OAuth only (Auth.js v5). No other sign-in method.
- **Domain restriction**: only `@sun-asterisk.com` Google accounts may sign in.
  - Enforced server-side in the `signIn` callback (`auth.ts`) on `profile.email` (Google-verified field, not client-supplied).
  - `hd: 'sun-asterisk.com'` authorization param is a Google account-chooser hint only — not the security gate.
  - Rejected sign-in (wrong domain, cancelled, blocked account) → redirected to `/login?error=AccessDenied`; error message shown.
- **Session strategy**: JWT (stateless cookie). `maxAge`: 7 days.
  - Valid cookie → auto-login / authenticated.
  - Expired cookie → no auto-login; Login page shown.
  - `signOut()` clears the session cookie.

## Roles

| Role | Source | Privilege |
|------|--------|-----------|
| `user` | default for all `@sun-asterisk.com` accounts | Standard authenticated access |
| `admin` | email present in `ADMIN_EMAILS` env (comma-separated) | + Admin Dashboard link + `/admin` route |

Role is derived in the `jwt` callback (`auth.ts`) by calling `roleForEmail(token.email)`, which reads `process.env.ADMIN_EMAILS` on every token refresh. It is surfaced on the session as `session.user.role`.

### JWT revocation lag (known limitation — H1)

Because sessions are stateless JWTs with a 7-day `maxAge`, there is no server-side session store to invalidate. If an email is removed from `ADMIN_EMAILS` (e.g. env updated + redeploy), the affected user retains their `admin` role until their current JWT expires or they sign out and sign back in — up to 7 days.

Operators must account for this when revoking admin access. If near-real-time revocation is required, lower `maxAge` for admin sessions or implement a token denylist (out of scope for this iteration).

## Route authorization

| Route | Access rule | Enforcement |
|-------|-------------|-------------|
| `/` (Homepage) | Public | None — header conditionally shows bell + account menu when authed |
| `/login` | Public; authed → redirect `/` | `getSession()` check in page RSC |
| `/awards-information`, `/kudos`, `/about` | Public placeholders | None |
| `/profile` | Authenticated only | `requireAuth()` → `redirect("/login")` if no session |
| `/admin` | Admin only | `requireAdmin()` → `redirect("/login")` if unauthed, `redirect("/")` if `user` role |
| `/api/auth/*` | Auth.js managed | OAuth callbacks, CSRF, session endpoints |

No middleware (`proxy.ts`) is used for auth — all gating is in Server Component page files.

## Account menu (header)

| State | Controls shown |
|-------|---------------|
| Logged out | "Sign in" link → `/login` |
| `user` | Avatar + dropdown: Profile, Sign out |
| `admin` | Avatar + dropdown: Profile, Sign out, Admin Dashboard |

## Secrets

| Variable | Purpose |
|----------|---------|
| `AUTH_SECRET` | NextAuth JWT signing secret |
| `AUTH_GOOGLE_ID` | Google OAuth client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth client secret |
| `ADMIN_EMAILS` | Comma-separated list of admin email addresses |

All secrets are in `.env` (gitignored). `.env.example` carries empty placeholders. No secrets are committed to the repository.
