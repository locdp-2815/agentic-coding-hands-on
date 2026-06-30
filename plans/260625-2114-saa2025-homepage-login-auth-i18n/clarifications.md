# Clarifications — SAA 2025: Homepage + Login (Google Auth + i18n)

MoMorph file: "SAA 2025 - Internal Live Coding" — fileKey `9ypp4enmFmdK3YAFJLIu6C`
Screens:
- `[iOS] Login` — screenId `8HGlvYGJWq` (mobile-first login)
- `Homepage SAA` — screenId `i87tDx10uM` (desktop web homepage, 46 specs / 62 test cases)

## Session 2026-06-25
- Q: Homepage scope? → A: Full Homepage + finish the Auth.js (NextAuth v5) Google login too — integrated build.
- Q: Links to not-yet-built pages (Awards Information, Sun* Kudos, About, Profile, Admin)? → A: Lightweight placeholder routes ("Coming soon"), so links work and no broken links (test ID-59).
- Q: (Login) Spec/docs language? → A: English (project default).
- Q: (Login) Localization? → A: Working language switcher via next-intl. Login offers VN/EN/JA; Homepage offers VN/EN (per spec ID-58 / A1.7).
- Q: (Login) Sign-in approach? → A: Auth.js (NextAuth v5), Google provider.
- Q: (Login) Domain restriction? → A: Restrict to @sun-asterisk.com (signIn callback; covers Login FUN_015).
- Q: (Login) Credentials? → A: Scaffold .env placeholders (AUTH_GOOGLE_ID/SECRET, AUTH_SECRET) + README setup; no secrets committed.
- Q: iOS design on Next.js web? → A: Login is responsive mobile-first web; device chrome (9:41/battery) NOT implemented. Homepage is responsive desktop-first web.

## Architecture decisions (orchestrator)
- **Auth gating in Server Components/layouts via `await auth()`** — NOT Auth.js middleware — to sidestep Next.js 16 `middleware`→`proxy.ts` rename + edge-runtime concerns. KISS, definitely works on 16.2.9.
- Session strategy: Auth.js JWT (stateless cookie). Auto-login = valid session present; logout via `signOut()`.
- **next-intl cookie-based locale (no `[locale]` URL prefix)** — avoids colliding with auth + placeholder routes; matches the in-place dropdown UX. Locales: vi (default), en, ja.
- Route map: `/` (Homepage, public) · `/login` (redirects to `/` if already authed) · placeholders `/awards-information`, `/kudos`, `/about`, `/profile` (auth required), `/admin` (admin role required).
- Public homepage: unauthenticated sees public content (test ID-0); bell + account menu render only when authed (ID-1).

## Defaults applied (correct if wrong)
- Admin role: determined by env allowlist `ADMIN_EMAILS` (comma-separated). Empty ⇒ no admins. Account menu shows "Admin Dashboard" only for admins (ID-5/37).
- Countdown target: env `NEXT_PUBLIC_EVENT_DATETIME` (ISO-8601, e.g. `2025-12-26T18:30:00+07:00`). Invalid ⇒ graceful fallback, no crash (ID-60). Updates each minute; 0-padded; at zero shows 00 and hides "Coming soon" (ID-41/42).
- Award cards: 6 static categories (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP) with hash-anchor links to `/awards-information#<slug>`.
- Notifications: bell + panel are presentational placeholder (no notification backend in scope); badge driven by a stub unread count.
- Widget button: floating quick-action button opens a small placeholder menu.
