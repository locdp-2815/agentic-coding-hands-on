# Phase 04 — App Chrome (Header / Footer / Widget)

**Priority**: P0 · **Status**: pending · **Track**: UI · **Depends**: 01, 02
Spec: `spec/homepage/spec.md` (Header A1, Footer 7, Widget 6)

## Goal
Shared auth-aware header, footer, and floating widget button.

## Steps
1. `src/components/chrome/site-header.tsx` (Server Component reads `await getSession()`): logo, nav links, right controls. Sticky.
   - Nav: active/hover states; logo → `/` + scroll top.
   - Language switch (VN/EN) → `setLocale`.
   - Authed: notification bell (badge from stub unread count) + account avatar.
2. `src/components/chrome/account-menu.tsx` (client `useSession`): dropdown — Profile, Sign out (`signOutAction`), + Admin Dashboard if `role==='admin'`. Keyboard (Enter/Space/Esc), click-outside, toggle.
3. `src/components/chrome/notification-bell.tsx` (client): panel placeholder; red badge when unread>0.
4. `src/components/chrome/site-footer.tsx`: logo (→ home+top), nav links incl. "Tiêu chuẩn chung", copyright. All links resolve.
5. `src/components/chrome/widget-button.tsx` (client): fixed bottom-right pill; click → placeholder quick-action menu.
6. Reusable `dropdown` primitive (keyboard + click-outside) from P01 UI.

## Success criteria
- Header renders logged-out / user / admin variants correctly (matches ID-1/5/36/37/38).
- Dropdowns: toggle, click-outside, keyboard (ID-30-35). No broken links (ID-59).
- VN/EN switch re-renders (ID-24-26).

## Delegation
`implementer` (momorph-implement-design), MoMorph Homepage refs.
