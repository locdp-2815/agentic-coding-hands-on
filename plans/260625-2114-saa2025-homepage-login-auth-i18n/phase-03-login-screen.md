# Phase 03 — Login Screen UI

**Priority**: P0 · **Status**: pending · **Track**: UI · **Depends**: 01, 02
Spec: `spec/login-screen/spec.md` · MoMorph `8HGlvYGJWq`

## Goal
Faithful, mobile-first `/login` screen wired to Auth.js + i18n.

## Steps
1. `app/login/page.tsx` (Server Component): `if (await getSession()) redirect('/')`. Reads `?error=`. Renders LoginScreen.
2. `src/components/login/login-screen.tsx`: full-bleed brand background, layout per spec.
3. Sub-components (each <200 LOC): `brand-logo`, `language-selector` (dropdown VN/EN/JA → `setLocale`), `google-login-button` (client: `signIn('google')`, pending spinner + disabled, double-click guard), `error-banner` (maps `?error=AccessDenied` → localized message).
4. Localized strings via `useTranslations('login')`.
5. Background image asset → `public/` (export from MoMorph) or CSS gradient fallback matching design.

## Files (create)
`app/login/page.tsx` · `src/components/login/*` · `public/login-bg.*`

## Success criteria
- All 6 design elements present, mobile-first responsive, faithful to design.
- Google-only sign-in; loading + double-click prevention; language switch re-renders text.
- Authed visitor redirected to `/`; error surfaces readable message.

## Delegation
Spawn `implementer` (momorph-implement-design) for pixel-faithful UI; pass MoMorph refs + this phase.
