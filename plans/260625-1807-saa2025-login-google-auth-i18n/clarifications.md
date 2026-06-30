# Clarifications — [iOS] Login (SAA 2025)

MoMorph screen: `[iOS] Login` — screenId `8HGlvYGJWq`, fileKey `9ypp4enmFmdK3YAFJLIu6C`
File: "SAA 2025 - Internal Live Coding"

## Session 2026-06-25
- Q: How much to build now (one screen vs full auth app)? → A: Full flow from the test cases (OAuth, auto-login, token-expiry, logout, redirect-when-authenticated, i18n, Home).
- Q: Language for spec and docs? → A: English (project default).
- Q: How to handle VN/EN/JA localization? → A: Working VN/EN/JA switcher (re-renders description, copyright, button text).
- Q: Google sign-in approach? → A: Auth.js (NextAuth v5) Google provider.
- Q: Restrict sign-in by Google account domain? → A: Restrict to @sun-asterisk.com; reject others in signIn callback (covers test FUN_015).
- Q: Provide Google OAuth credentials, or scaffold? → A: Scaffold with .env placeholders (GOOGLE_CLIENT_ID/SECRET, AUTH_SECRET) + README setup docs; no secrets committed.
- Q: Which i18n library? → A: next-intl.
- Q: iOS design on a Next.js web target — implement as? → A: Responsive mobile-first web screen (device chrome 9:41/battery is NOT implemented).

## Defaults applied (correct if wrong)
- Home screen: minimal authenticated placeholder (shows signed-in user + logout) — no Home design exists yet.
- Session: Auth.js JWT strategy (stateless cookie). Auto-login = valid session cookie present; expiry handled by Auth.js session maxAge; logout clears session.
- Localization mechanism: decided by research (cookie-based locale vs `/[lang]` routing) — chosen to best fit the in-screen dropdown UX without fighting the auth proxy.
