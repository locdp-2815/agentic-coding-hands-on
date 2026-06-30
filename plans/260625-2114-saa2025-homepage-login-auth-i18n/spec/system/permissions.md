# Permissions & Auth — SAA 2025 (forward-draft)

> Forward-draft authored at Stage 1.5. Promote to `docs/system/permissions.md` at implement-start.

## Authentication
- **Provider**: Google OAuth only (Auth.js v5). No other sign-in method (Login TC_ACC_003).
- **Domain restriction**: only `@sun-asterisk.com` Google accounts may sign in. Enforced in the `signIn` callback (return false for other domains) AND Google `hd: 'sun-asterisk.com'` authorization param as a hint. Rejected sign-in → redirected back to `/login?error=AccessDenied`; error message shown (Login FUN_010, FUN_015).
- **Session**: JWT strategy (stateless cookie). Valid cookie ⇒ auto-login / authenticated (Login FUN_012). Expiry via session `maxAge`; expired ⇒ no auto-login, shows Login (FUN_013). `signOut()` clears session (FUN_014).

## Roles
- `admin` | `user`. Role derived from email membership in env `ADMIN_EMAILS` (comma-separated allowlist). Default: everyone is `user`.
- Role surfaced on the session (`session.user.role`) via the `jwt`/`session` callbacks.

## Route authorization (enforced in layouts/pages via `await auth()`)
| Route | Access |
|-------|--------|
| `/` (Homepage) | Public. Unauthed sees public content (Homepage ID-0); bell + account menu only when authed (ID-1). |
| `/login` | Public. If already authed → redirect to `/` (Login TC_ACC_002). |
| `/awards-information`, `/kudos`, `/about` | Public placeholders. |
| `/profile` | Authed only → else redirect `/login`. |
| `/admin` | Admin only → else redirect `/` (or 403). |
| `/api/auth/*` | Auth.js managed. |

## Account menu (header)
- Logged out: shows nothing user-specific (or a sign-in affordance).
- `user`: Profile, Sign out (Homepage ID-36/38).
- `admin`: Profile, Sign out, **Admin Dashboard** (ID-5/37).

## Secrets
- `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, `ADMIN_EMAILS` — `.env` (gitignored). `.env.example` carries placeholders + README setup steps. No secrets committed.
