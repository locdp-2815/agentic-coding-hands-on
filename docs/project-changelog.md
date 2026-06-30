# Project Changelog

---

## 2026-06-27 (3)

### feat: Countdown / Prelaunch page (`/prelaunch`) from Figma

**Scope:** New full-screen prelaunch landing (Figma `2268:35127`) — keyvisual artwork under a dark gradient with a large centered live countdown.

- Reuses the home keyvisual (same source art, flipped so the ribbon reads on the right) + cover gradient; root uses `isolate` so the background layer renders correctly.
- `PrelaunchCountdown` reuses `src/lib/countdown.ts`; large frosted gold LCD cells, responsive. Heading `home.prelaunch.heading` added to vi/en/ja; labels reuse `home.countdown.*`.

#### Quality

- 15/15 tests pass · `tsc` clean · ESLint clean · production build clean (`/prelaunch` added) · 0 console errors (390px & 1440px).

---

## 2026-06-27 (2)

### feat: Awards Information page (`/awards-information`) from Figma

**Scope:** Replaced the `/awards-information` placeholder with the full "Hệ thống giải thưởng SAA 2025" page (Figma `313:8436`), wired to real assets and the shared chrome.

- Keyvisual banner + ROOT FURTHER logo + centered title block.
- Desktop sticky category menu with scroll-spy highlighting; six award detail blocks with the gold orb (alternating left/right) + frosted card (description, prize count, prize value; Signature shows dual individual/team values).
- Reuses shared chrome: `HomeHeader` (now takes `active`), `HomeFooter`, `KudosSection`, `FloatButton`, `BottomNav` (now takes `active`). Added Target / Diamond / License inline icons.
- Award detail copy (Vietnamese, verbatim from design) in `src/lib/award-details.ts`. Per-award `id`s remain the hash-anchor targets for homepage card links.
- Responsive: desktop pixel-close; stacks on mobile (menu hidden).

#### Quality

- 15/15 vitest tests pass · `tsc --noEmit` clean · ESLint clean · production build clean · 0 console errors (390px & 1440px).

#### Known limitations

- Award detail copy + row labels are VN-only; `en`/`ja` i18n is a follow-up.

---

## 2026-06-27

### feat: responsive home from Figma — [iOS] Home (mobile) + Homepage SAA (desktop)

**Scope:** Rebuilt `/` as one responsive page matching two Figma frames pixel-close, wired to real exported artwork.

- **Mobile (`< md`)** — Figma `6885:8978` ([iOS] Home): single-column app layout, overlay header (logo · language · search · bell), frosted-LCD countdown, horizontal award rail, KUDOS banner, floating Kudos pill, bottom tab bar (SAA 2025 · Awards · Kudos · Profile).
- **Desktop (`≥ md`)** — Figma `2167:9026` (Homepage SAA): nav header (+ notification dot · profile), full ROOT FURTHER essay with watermark + quote, 2×3 award grid, overlaid KUDOS brand banner, footer.
- **Real assets** — keyvisual, ROOT FURTHER logo, Sun* flame, shared award orb + 6 gold name graphics, KUDOS banner/bg pulled from Figma and resized into `public/home/`; inline VN-flag SVG (fixes emoji-flag rendering on Windows). Replaces the prior CSS-gradient/orb approximations.
- **Type & tokens** — Montserrat (latin + vietnamese subsets) via `next/font`; design tokens aligned to Figma (`--brand #ffea9e`, `--background #00101a`, `--gold-border`, `--divider`).
- **Copy** — event/livestream/CTA text and the full "Root Further" essay (5 paragraphs + quote) taken from the design; added across vi/en/ja.

#### Quality

- 15/15 vitest tests pass · `tsc --noEmit` clean · ESLint clean · 0 browser console errors (verified at 390px & 1440px via Playwright).

---

## 2026-06-25

### feat: SAA 2025 Homepage + Google login

**Scope:** Auth.js v5 (Google, @sun-asterisk.com restricted) · Homepage · Login screen · VN/EN/JA i18n (next-intl) · Countdown · Placeholder routes

**Stack:** Next.js 16.2.9 (App Router) · React 19.2 · TypeScript 5 · Tailwind CSS v4 · Auth.js v5 beta · next-intl

#### What shipped

- **Google OAuth login** (`/login`) — domain-restricted to `@sun-asterisk.com`; error feedback on rejected sign-in; language switcher (VN/EN/JA); loading + double-click prevention on CTA.
- **Homepage** (`/`) — sticky auth-aware header; hero with live countdown (env-driven, minute tick, zero-state + invalid fallback); Root Further content; 6-card awards grid (3/2/1-col responsive, hash anchors); Sun* Kudos section; footer; floating widget button.
- **Auth system** — JWT session (7-day maxAge); `admin` / `user` roles from `ADMIN_EMAILS` env; `requireAuth` / `requireAdmin` page-level guards; no middleware dependency.
- **i18n** — cookie-based locale (no URL prefix); `vi` default; `en`, `ja` supported; `setLocale` server action; locale validated before cookie write.
- **Placeholder routes** — `/awards-information`, `/kudos`, `/about`, `/profile` (auth-gated), `/admin` (admin-only).

#### Quality

- 15/15 vitest unit tests pass (countdown helpers, auth policy, locale helpers, award-card, google-login-button).
- `npm run build` clean. `npx tsc --noEmit` clean. ESLint clean.
- Reviewer: DONE_WITH_CONCERNS — 0 critical issues. H1 (JWT 7-day admin revocation lag) documented in `auth.ts` and `docs/system/permissions.md`. H2/M2/M4 fixed during review cycle.

#### Known limitations

- JWT revocation lag: removing an email from `ADMIN_EMAILS` takes effect on next sign-in or session expiry (up to 7 days). See `docs/system/permissions.md`.
- Notification panel and widget menu are intentional placeholders (no backend).
- Hero and login backgrounds are CSS gradient approximations of brand design assets.
- Nav link text (`aboutSaa`, `awardsInfo`, `kudos`) is in English in `vi.json` and `ja.json` — pending design confirmation on whether these are brand names (intentional) or untranslated (oversight).
