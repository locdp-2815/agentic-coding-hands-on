# Phase 01 — Foundation & i18n

**Priority**: P0 · **Status**: pending · **Track**: infra · **Depends**: —
Spec: `spec/system/architecture.md`

## Goal
Project foundation + working VN/EN/JA localization (cookie-based, no URL prefix).

## Steps
1. Deps: `npm i next-auth@beta next-intl`. (next-intl needs the plugin in `next.config.ts`.)
2. `next.config.ts`: wrap with `createNextIntlPlugin('./i18n/request.ts')`.
3. `i18n/request.ts`: `getRequestConfig` → read `locale` cookie (default `vi`), load `messages/<locale>.json`.
4. `messages/{vi,en,ja}.json`: catalogs (login.*, home.*, common.*). Source strings from design (VI primary, EN from specs, JA best-effort).
5. `src/lib/locale.ts`: `SUPPORTED_LOCALES`, `setLocale` **server action** (set `locale` cookie + `revalidatePath('/')`).
6. `app/layout.tsx`: `<html lang={locale}>`, fonts, `NextIntlClientProvider`, `SessionProvider` (added in P02). Global background.
7. Tailwind v4 theme tokens in `app/globals.css` via `@theme`: brand colors (dark navy bg, brand yellow `#F5D061`-ish, white text), display font for ROOT FURTHER, radii.
8. `src/components/ui/`: small primitives (Button, Dropdown) reused across screens.

## Files (create)
`next.config.ts`(edit) · `i18n/request.ts` · `messages/vi.json|en.json|ja.json` · `src/lib/locale.ts` · `app/layout.tsx`(edit) · `app/globals.css`(edit) · `src/components/ui/*`

## Success criteria
- App builds; `locale` cookie switches messages on `/` (verified in later phases).
- `<html lang>` reflects active locale. No `[locale]` route segment.

## Notes
- Exact brand colors/fonts: implementer pulls precise values from MoMorph design data per screen.
