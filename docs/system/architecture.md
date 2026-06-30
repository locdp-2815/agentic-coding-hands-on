# System Architecture — SAA 2025 Web App

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16.2.9 — App Router, Turbopack |
| UI | React 19.2, TypeScript 5, Tailwind CSS v4 |
| Auth | Auth.js (next-auth) v5 beta — Google provider, JWT session |
| i18n | next-intl — cookie-based locale, no URL prefix |
| Fonts | Geist Sans / Geist Mono (Google Fonts, next/font) |

## Next.js 16 conventions (breaking changes vs earlier knowledge)

- Middleware file renamed to `proxy.ts`. Auth gating is NOT done in middleware — layouts/pages call `await auth()` directly (avoids edge-runtime pitfalls; KISS).
- `cookies()`, `headers()`, route `params` are **async** — always `await` them.
- Tailwind v4: configuration lives in `@theme` blocks inside `app/globals.css`; PostCSS plugin is `@tailwindcss/postcss`.

## Directory layout (as-built)

```
app/
  layout.tsx                     Root layout: <html lang>, NextIntlClientProvider, fonts
  page.tsx                       Homepage (public, Server Component)
  login/page.tsx                 Login screen (redirects → / if authed)
  awards-information/page.tsx    Placeholder
  kudos/page.tsx                 Placeholder
  about/page.tsx                 Placeholder
  profile/page.tsx               Auth-gated placeholder
  admin/page.tsx                 Admin-only placeholder
  api/auth/[...nextauth]/route.ts  Auth.js handlers
  globals.css                    Tailwind v4 @theme + global styles

auth.ts                          NextAuth config (providers, callbacks, session)
i18n/request.ts                  next-intl getRequestConfig — reads NEXT_LOCALE cookie
messages/
  vi.json                        Vietnamese (default)
  en.json                        English
  ja.json                        Japanese

src/
  lib/
    auth-policy.ts               Pure helpers: isAllowedEmail, roleForEmail, ALLOWED_DOMAIN
    session.ts                   getSession, requireAuth, requireAdmin (thin wrappers over auth())
    auth-actions.ts              signOut server action
    locale.ts                    SUPPORTED_LOCALES, DEFAULT_LOCALE, locale helpers
    locale-actions.ts            setLocale server action (sets NEXT_LOCALE cookie)
    countdown.ts                 parseEventDate, computeRemaining, pad2 (pure, unit-tested)
    awards.ts                    Awards metadata (title, slug, description, thumbnail)
  components/
    providers.tsx                SessionProvider (next-auth/react) wrapper
    brand/sun-logo.tsx           SVG logo
    chrome/
      site-header.tsx            Sticky auth-aware header (Server Component)
      site-footer.tsx            Footer with nav links + copyright
      nav-links.tsx              Centered navigation links
      account-menu.tsx           User/admin dropdown (Client Component)
      notification-bell.tsx      Bell icon w/ badge — placeholder panel
      widget-button.tsx          Floating bottom-right pill — placeholder menu
    home/
      hero.tsx                   Hero section: title, countdown, event info, CTAs
      countdown.tsx              Client Component — minute-tick countdown tiles
      root-further-content.tsx   Body copy + quote section
      awards-section.tsx         Awards grid (3/2/1-col responsive)
      award-card.tsx             Individual award card with hash-anchor link
      kudos-section.tsx          Sun* Kudos section
    login/
      login-screen.tsx           Full login page layout
      google-login-button.tsx    Google OAuth CTA with pending/disabled state
    i18n/
      language-selector.tsx      Locale switcher (Client Component)
    ui/
      button.tsx                 Base button
      dropdown.tsx               Accessible dropdown (click-outside + keyboard)
    placeholder-page.tsx         Shared placeholder for unbuilt pages
```

## Data flows

### Session

```
auth.ts (NextAuth)
  ↓  signIn callback — hard gate: verified @sun-asterisk.com only
  ↓  jwt callback   — injects token.role from ADMIN_EMAILS env
  ↓  session callback — surfaces session.user.role

Server Components: await auth() → session or null
  → SiteHeader, requireAuth, requireAdmin
Client Components needing reactive session:
  → SessionProvider (providers.tsx) + useSession()
  → AccountMenu
```

### Locale

```
User selects locale
  → setLocale() server action (locale-actions.ts)
    → sets NEXT_LOCALE cookie (1 year, path="/", sameSite=lax)
    → revalidatePath("/", "layout") — triggers router cache purge on next navigation

On every request:
  → i18n/request.ts reads NEXT_LOCALE cookie
    → isSupportedLocale guard; falls back to DEFAULT_LOCALE (vi)
    → loads messages/{locale}.json
    → NextIntlClientProvider makes messages available client-side
  → Server components: getTranslations()
  → Client components: useTranslations()
```

### Countdown

```
NEXT_PUBLIC_EVENT_DATETIME env (ISO-8601, captured at bundle time)
  → parseEventDate() → Date | null
  → computeRemaining(now, target) called on mount + every 60 s (setInterval)
  → pad2() formats each tile value
  → showComingSoon = valid && !reached
  → Invalid/missing env → valid:false → shows 00 00 00, hides "Coming soon"
```

## Route authorization matrix

| Route | Guard | Behavior |
|-------|-------|----------|
| `/` | None | Public. Header shows auth-aware controls only when authed. |
| `/login` | `getSession()` in page | If authed → `redirect("/")`. |
| `/awards-information`, `/kudos`, `/about` | None | Public placeholders. |
| `/profile` | `requireAuth()` | Unauthed → `redirect("/login")`. |
| `/admin` | `requireAdmin()` | Non-admin → `redirect("/")`. Unauthed → `redirect("/login")`. |
| `/api/auth/*` | Auth.js managed | OAuth callbacks, CSRF, session. |

Auth gating is implemented at page level in Server Components — no middleware involved.

## External integrations

- **Google OAuth** — Google Cloud OAuth 2.0 client. Credentials via `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET`. `hd: 'sun-asterisk.com'` param is a Google account-chooser hint (not the security gate — the gate is the `signIn` callback).

## Intentional placeholders (not bugs)

- Notification bell panel: renders but has no backend; `unreadCount` is always 0.
- Widget button menu: floats correctly; click action is a placeholder.
- Background images on Login and Hero sections: CSS gradient approximations of the brand backgrounds from the design file.
- `/awards-information`, `/kudos`, `/about`, `/profile`, `/admin`: render placeholder copy via `PlaceholderPage` component.

## Non-goals (this iteration)

- No database — persistence is JWT session only.
- No notification backend.
- No detail content for awards/kudos/about.
- No real-time admin revocation — see `docs/system/permissions.md` for JWT TTL note.
