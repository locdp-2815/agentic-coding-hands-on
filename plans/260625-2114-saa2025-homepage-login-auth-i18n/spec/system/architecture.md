# System Architecture — SAA 2025 Web App (forward-draft)

> Forward-draft authored at Stage 1.5. Promote to `docs/system/architecture.md` at implement-start.

## Stack
- **Next.js 16.2.9** App Router (Turbopack), **React 19.2**, **TypeScript 5**, **Tailwind CSS v4**.
- **Auth**: Auth.js / NextAuth v5 (`next-auth@beta`), Google provider, JWT session.
- **i18n**: `next-intl` (cookie-based locale, no URL prefix). Locales: `vi` (default), `en`, `ja`.

## Next.js 16 conventions (breaking vs prior knowledge)
- Middleware renamed → `proxy.ts`. **We do NOT use it** for auth — gating is done in layouts/pages via `await auth()` (KISS, avoids edge-runtime + rename pitfalls).
- `cookies()` / `headers()` / route `params` are **async** (`await`).
- Tailwind v4: config via `@theme` in CSS (`app/globals.css`), `@tailwindcss/postcss`.

## Layers
```
app/
  layout.tsx                  root: <html lang>, NextIntlClientProvider, fonts, session-aware
  page.tsx                    Homepage (public, Server Component)
  login/page.tsx              Login screen (redirects to / if authed)
  (placeholders)/             awards-information, kudos, about, profile, admin
  api/auth/[...nextauth]/route.ts   Auth.js handlers
auth.ts                       NextAuth config (providers, callbacks, session)
i18n/request.ts               next-intl getRequestConfig (reads locale cookie)
messages/{vi,en,ja}.json      translation catalogs
src/lib/                      session helpers, env, countdown, locale action
src/components/               header, footer, hero, countdown, award-card, ... (each <200 LOC)
```

## Data flow
- **Session**: `await auth()` in Server Components → drives header (logged-out / user / admin). Client needs reactive session → `SessionProvider` (next-auth/react) + `useSession()` where interactivity required (account menu).
- **Locale**: `locale` cookie → `getRequestConfig` → messages → `NextIntlClientProvider` → `useTranslations()` (client) / `getTranslations()` (server). Switch = server action sets cookie + `revalidatePath('/')`.
- **Countdown**: target from `NEXT_PUBLIC_EVENT_DATETIME` (ISO-8601). Client component ticks each minute; pure helper computes days/hours/minutes; invalid → fallback (00s + hide "Coming soon").

## External integrations
- Google OAuth (Google Cloud OAuth client) — credentials via env, scaffolded in `.env.example`.

## Non-goals (this iteration)
- Notification backend (bell/panel are placeholder). Award/Kudos/About detail content (placeholder routes). Database (no persistence beyond JWT session).
