# Feature Spec — Homepage SAA

- MoMorph: screenId `i87tDx10uM`, fileKey `9ypp4enmFmdK3YAFJLIu6C` (46 specs / 62 test cases)
- Target: responsive **desktop-first** web page at `/` (public). lang: en (spec) · UI locales: VN/EN

## Sections (top→bottom)
### Header (A1) — sticky, transparent-over-hero
- Logo (left, 64x60) → click navigates home + scroll top (ID-2/18).
- Nav links (center): About SAA 2025 (active/selected), Awards Information, Sun* Kudos. Active = yellow + underline; hover = highlight. Selected click scrolls to top (ID-9/20-23).
- Right controls: Notification bell (40x40, red badge if unread) — **authed only** (ID-11/27-29); Language `VN` switch (VN/EN only, ID-10/24-26/58); Account avatar (40x40) — **authed only**.
- Account menu: user → Profile, Sign out; admin → + Admin Dashboard (ID-36/37/38). Dropdowns: toggle, click-outside close, keyboard Enter/Space/Esc (ID-30-35).

### Hero / Keyvisual (3.5, B1, B2, B3)
- "ROOT FURTHER" large title; "Coming soon" subtitle (B1.2) — hidden once event reached (ID-42/43).
- **Countdown** (B1/B1.3): DAYS / HOURS / MINUTES, each 2-digit 0-padded tiles. Auto-update per minute (ID-39/40). Target = env `NEXT_PUBLIC_EVENT_DATETIME` (ISO-8601, ID-56/57). At/after target → 00 00 00 + hide "Coming soon" (ID-41). Invalid datetime → graceful fallback, no crash (ID-60).
- Event info (B2): "Thời gian: 18h30" (design shows 26/12/2025), "Địa điểm: Âu Cơ Art Center", "Tường thuật trực tiếp..." note (ID-14).
- CTA (B3): "ABOUT AWARDS" (filled/yellow, hover state) → `/awards-information`; "ABOUT KUDOS" (outline) → `/kudos` (ID-44/45/46).
- Decorative root-pattern background (cover).

### Root Further content (B4)
- Large decorative ROOT/FURTHER background typography; multi-paragraph body; quote "A tree with deep roots fears no storm" (Cây sâu bền rễ...). Static, responsive wrap.

### Awards (C1, C2)
- Caption "Sun* annual awards 2025"; title "Hệ thống giải thưởng"; subtitle.
- **6 cards** in grid — desktop 3-col, tablet/mobile 2-col, (1-col narrowest) (ID-15/16): Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP. Each: thumbnail (glow ring), title, 1-2 line desc (clamp + ellipsis), "Chi tiết" link.
- Click image/title/Chi tiết → `/awards-information#<category-slug>` (hash anchor) (ID-47-52). Missing hash → page w/o autoscroll (ID-62). Hover → lift + glow (ID-51).

### Sun* Kudos (D1, D2)
- Label "Phong trào ghi nhận", title "Sun* Kudos", description, "Chi tiết" button → `/kudos` (ID-53). KUDOS brand image (right).

### Widget button (6) — floating fixed bottom-right
- Yellow pill (pencil icon + SAA icon + "/"). Click → quick-action placeholder menu (ID-54).

### Footer (7)
- Logo (left) → home+top (ID-19). Nav links (center): About SAA 2025, Awards Information, Sun* Kudos, Tiêu chuẩn chung. Copyright (right) "Bản quyền thuộc về Sun* © 2025" (ID-17/55). No broken links (ID-59).

## Acceptance criteria
- Overall structure matches ID-7 (header→hero→countdown→content→awards→kudos→widget→footer).
- Countdown: env-driven, minute tick, 0-pad, zero-state, invalid fallback.
- Language VN/EN switch re-renders localized text (ID-25/26).
- Responsive grid 3/2/1; auth-aware header (logged-out vs user vs admin).
- All nav links resolve (placeholder pages), award cards carry hash anchors.

## Out of scope (placeholders)
- Detail content of Awards Information / Kudos / About; notification backend; widget actions.
