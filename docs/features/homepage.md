# Feature — Homepage

**Route:** `/` (public)
**Design ref:** MoMorph / Figma fileKey `9ypp4enmFmdK3YAFJLIu6C`
- Mobile (`< md`): **[iOS] Home** — Figma node `6885:8978` (MoMorph screenId `OuH1BUTYT0`)
- Desktop (`≥ md`): **Homepage SAA** — Figma node `2167:9026`

**Responsive:** one page renders the mobile [iOS] layout below the `md` breakpoint and the desktop layout at `md` and up. Built pixel-close to the Figma frames using the **real exported artwork** (see Assets below), Montserrat type, and design tokens (`--brand #ffea9e`, `--background #00101a`, `--gold-border #998c5f`, `--divider #2e3940`).

**Locale support:** VN / EN (homepage language switcher exposes these two only; JA available system-wide but not in the home switcher)

## Purpose

Public landing page for SAA 2025. Mobile presents an app-style single column with a bottom tab bar; desktop presents the full marketing layout with a nav header and footer.

## Page structure (top → bottom)

```
Hero (incl. HomeHeader)  — keyvisual art + logo, countdown, event info, CTAs
                           · mobile header: logo · language · search · bell
                           · desktop header: logo · nav · bell(•) · language · profile
RootFurtherContent       — mobile: condensed note · desktop: full essay + quote + watermark
AwardsSection            — mobile: horizontal rail · desktop: 2×3 grid
KudosSection             — mobile: banner + note · desktop: brand banner w/ overlaid content
HomeFooter               — desktop only (logo · nav · copyright)
FloatButton              — floating Kudos pill, bottom-right (placeholder)
BottomNav                — mobile only (SAA 2025 · Awards · Kudos · Profile)
```

## Assets (public/home/)

Real Figma exports, resized for web: `keyvisual.webp`, `root-further-logo.png`, `logo.png` (Sun* flame), `award-bg.png` (shared gold orb), `award-{top-talent,top-project,top-project-leader,best-manager,signature-creator,mvp}.png` (gold name graphics), `kudos-banner.png` (mobile), `kudos-bg.jpg` (desktop). The VN flag is an inline SVG (`icons.tsx`). The desktop "KUDOS" wordmark is set in type (SVN-Gotham not available) over the flame logo + `kudos-bg.jpg` — the only intentional visual approximation.

## Sections

### Header (sticky)

- Sun* logo (left) → navigates home + scrolls to top.
- Nav links (center): About SAA 2025, Awards Information, Sun* Kudos. Active link: yellow + underline.
- Right controls (always): Language switcher VN/EN.
- Right controls (authed only): Notification bell (red badge if unread — placeholder, always 0) · Account avatar.
- Account dropdown:
  - `user`: Profile, Sign out.
  - `admin`: Profile, Sign out, Admin Dashboard.
  - Dropdown: toggle on click, close on click-outside or Esc, keyboard Enter/Space supported.

### Hero / Keyvisual

- "ROOT FURTHER" large title.
- "Coming soon" subtitle — hidden once the event datetime is reached.
- **Countdown tiles** (DAYS / HOURS / MINUTES): 2-digit 0-padded, updates every minute.
  - Target: `NEXT_PUBLIC_EVENT_DATETIME` env (ISO-8601, resolved at bundle time).
  - At/after target: shows `00 00 00`, hides "Coming soon".
  - Missing or invalid env: same zero state, no crash.
- Event info: time (18h30), venue (Âu Cơ Art Center), live-stream note. Static copy from design.
- CTAs: "ABOUT AWARDS" (filled/yellow) → `/awards-information`; "ABOUT KUDOS" (outline) → `/kudos`.
- Background: decorative root-pattern CSS gradient (intentional approximation of brand asset).

### Root Further content

Static section: large decorative ROOT/FURTHER background typography, multi-paragraph body, quote ("A tree with deep roots fears no storm" / "Cây sâu bền rễ..."). Responsive text wrap.

### Awards (6-card grid)

- Section heading: "Sun* annual awards 2025" / "Hệ thống giải thưởng".
- Grid: 3-col desktop, 2-col tablet, 1-col mobile.
- Cards: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP.
- Each card: thumbnail with glow ring, title, 2-line clamped description, "Chi tiết" link.
- Click image / title / "Chi tiết" → `/awards-information#<category-slug>`.
- Hover: lift + glow effect.

### Sun* Kudos

Static promo: label "Phong trào ghi nhận", title "Sun* Kudos", description, "Chi tiết" button → `/kudos`. KUDOS brand image on the right.

### Widget button (floating)

Yellow pill (pencil icon + SAA icon), fixed bottom-right. Click → placeholder quick-action menu (intentional placeholder — no actions implemented).

### Footer

Logo (left) → home + scroll top. Nav links: About SAA 2025, Awards Information, Sun* Kudos, Tiêu chuẩn chung. Copyright "Bản quyền thuộc về Sun* © 2025".

## Countdown implementation details

```
src/lib/countdown.ts        — pure helpers (unit-tested)
  parseEventDate(iso)       → Date | null
  computeRemaining(now, target) → Remaining { days, hours, minutes, reached, valid }
  pad2(n)                   → 2-digit string (pads; does not cap — 3-digit days display if >99)

src/components/home/countdown.tsx  — Client Component
  target = parseEventDate(process.env.NEXT_PUBLIC_EVENT_DATETIME)  // module-level, bundle-time
  useEffect → setInterval(update, 60_000)  // client clock, avoids hydration mismatch
```

## Key files

| File | Role |
|------|------|
| `app/page.tsx` | Page RSC — composes all sections; responsive shell |
| `src/components/home/hero.tsx` | Keyvisual hero (logo, countdown, event, CTAs) + embeds HomeHeader |
| `src/components/home/home-header.tsx` | Responsive top bar (mobile icons / desktop nav) |
| `src/components/home/home-language.tsx` | Language switcher with inline VN flag (Client Component) |
| `src/components/home/countdown.tsx` | Live countdown — frosted LCD digit cells (Client Component) |
| `src/components/home/root-further-content.tsx` | Mobile note / desktop essay + quote |
| `src/components/home/section-header.tsx` | Caption + divider + title (shared) |
| `src/components/home/awards-section.tsx` | Mobile rail / desktop 2×3 grid |
| `src/components/home/award-card.tsx` | Card: orb + name graphic + hash-anchor link |
| `src/components/home/kudos-section.tsx` | Mobile stacked / desktop overlaid banner |
| `src/components/home/home-footer.tsx` | Desktop footer |
| `src/components/home/bottom-nav.tsx` | Mobile bottom tab bar |
| `src/components/home/float-button.tsx` | Floating Kudos pill |
| `src/components/home/icons.tsx` | Inline SVG icon set (incl. VN flag) |
| `src/lib/awards.ts` | Awards metadata (title key, slug, name-graphic path) |
| `src/lib/locale.ts` | `HOME_LOCALES = ["vi", "en"]` |

> Note: `src/components/chrome/*` (SiteHeader/SiteFooter/AccountMenu/NotificationBell/WidgetButton) are no longer used by `/`; they remain in use by the placeholder routes.

## Intentional placeholders

- Header search / notification / profile controls: presentational only (no backend).
- Float button: no action implemented.
- Desktop "KUDOS" wordmark: typeset approximation (brand font SVN-Gotham unavailable).

## Out of scope

- Detail content for `/awards-information`, `/kudos`, `/about`.
- Real notification data.
- Widget quick-action functionality.
