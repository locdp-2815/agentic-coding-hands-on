# Phase 02 — Auth (Auth.js v5 Google + roles)

**Priority**: P0 · **Status**: pending · **Track**: infra · **Depends**: 01
Spec: `spec/system/permissions.md`

## Goal
Google sign-in restricted to @sun-asterisk.com, JWT session, role (user/admin), session helpers.

## Steps
1. `auth.ts` (root): `NextAuth({...})` → export `{ handlers, auth, signIn, signOut }`.
   - Provider: `Google({ authorization: { params: { hd: 'sun-asterisk.com', prompt: 'select_account' } } })`.
   - `callbacks.signIn`: return false unless `profile.email` ends `@sun-asterisk.com` AND `email_verified`.
   - `callbacks.jwt`: set `token.role` = admin if email in `ADMIN_EMAILS` else user.
   - `callbacks.session`: expose `session.user.role`.
   - `session: { strategy: 'jwt', maxAge }`. `pages: { signIn: '/login', error: '/login' }`.
2. `app/api/auth/[...nextauth]/route.ts`: `export const { GET, POST } = handlers`.
3. `src/lib/session.ts`: `getSession()` (`await auth()`), `requireAuth()` (redirect `/login` if none), `requireAdmin()` (redirect `/` if not admin), `isAdmin(session)`.
4. `src/lib/auth-actions.ts`: `signInWithGoogle()` + `signOutAction()` server actions.
5. `SessionProvider` wired in `app/layout.tsx` for client `useSession()`.
6. `types/next-auth.d.ts`: augment `Session`/`JWT` with `role`.
7. `.env.example`: `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, `ADMIN_EMAILS`, `NEXT_PUBLIC_EVENT_DATETIME`. Ensure `.env*` gitignored. README "Auth setup" section (Google Cloud OAuth client, redirect URI `/api/auth/callback/google`).

## Success criteria
- Build clean. signIn callback rejects non-sun-asterisk (unit-tested). Role resolves from env.
- No secrets committed. `await auth()` returns session in a Server Component.

## Security
- Domain check server-side in callback (not just `hd` hint). `AUTH_SECRET` required.
