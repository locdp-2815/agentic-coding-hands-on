# Feature — Awards Information

**Route:** `/awards-information` (public)
**Design ref:** Figma fileKey `9ypp4enmFmdK3YAFJLIu6C`, node `313:8436` ("Hệ thống giải thưởng SAA 2025") — desktop frame; built responsive (stacks on mobile).

## Purpose

Detail page for the SAA 2025 award system. Each homepage award card hash-links here (`/awards-information#<slug>`); the per-award sections carry matching `id`s as scroll targets.

## Page structure (top → bottom)

```
HomeHeader (active="awards")  — shared chrome; "Award Information" nav active
Hero title                    — keyvisual banner + ROOT FURTHER logo + "Hệ thống giải thưởng SAA 2025"
AwardMenu + award list        — sticky category menu (desktop) + 6 alternating detail blocks
KudosSection                  — shared Sun* Kudos banner (reused from home)
HomeFooter                    — desktop footer
FloatButton                   — floating Kudos pill
BottomNav (active="awards")   — mobile tab bar
```

## Award detail blocks (mms_D)

Six blocks, orb alternating left/right by index (even → left, odd → right). Each block:
- **Orb** — shared `award-bg.png` glow + the award's gold name graphic (`public/home/award-*.png`).
- **Frosted card** — title (gold + target icon), description, `Số lượng giải thưởng` (count + unit), `Giá trị giải thưởng` (VND amount + note). Signature 2025 shows two values separated by a "Hoặc" rule.

Content (Vietnamese, verbatim from the design) lives in `src/lib/award-details.ts`.

## Key files

| File | Role |
|------|------|
| `app/awards-information/page.tsx` | Page RSC — composes chrome, hero title, menu + list, kudos |
| `src/components/awards/award-menu.tsx` | Sticky category menu w/ scroll-spy (Client Component) |
| `src/components/awards/award-detail-block.tsx` | One award: orb + frosted detail card |
| `src/lib/award-details.ts` | Per-award copy, counts, prize values, name-graphic + height |
| `src/components/home/{home-header,home-footer,kudos-section,float-button,bottom-nav}.tsx` | Reused shared chrome (header/bottom-nav take an `active` prop) |

## Notes / follow-ups

- Award detail copy is Vietnamese-only (design source language); not yet in the `en`/`ja` message catalogs. Row labels (`Số lượng giải thưởng`, `Giá trị giải thưởng`, `Hoặc`) are likewise hardcoded VN. i18n is a follow-up.
- No dedicated mobile frame was provided; mobile is a sensible stacked adaptation of the desktop design.
