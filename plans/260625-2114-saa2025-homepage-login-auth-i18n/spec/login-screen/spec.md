# Feature Spec — Login Screen (`[iOS] Login`)

- MoMorph: screenId `8HGlvYGJWq`, fileKey `9ypp4enmFmdK3YAFJLIu6C`
- Target: responsive **mobile-first** web screen at `/login`. Device chrome (status bar) NOT implemented.
- lang: en (spec) · UI locales: VN/EN/JA

## Purpose
Entry point for Sun* employees. Single sign-in method: Google OAuth (domain-restricted). Authenticated users never see it (redirect to `/`).

## Layout (top→bottom over a full-bleed brand background image)
1. **Header row**: Sun* Annual Awards logo (top-left) · Language selector (top-right): flag + code (`VN` default) + dropdown caret.
2. **Hero text**: "ROOT FURTHER" (very large display type).
3. **Description**: localized — VI "Bắt đầu hành trình của bạn cùng SAA 2025. Đăng nhập để khám phá!" / EN "Start your journey with SAA 2025. Log in to explore!".
4. **Login button**: pill, label "LOGIN With Google" + Google logo icon (right). Primary CTA.
5. **Footer copyright**: localized "Bản quyền thuộc về Sun* © 2025" / "Copyright belongs to Sun* © 2025".

## Behaviors
| Item | Behavior |
|------|----------|
| Language selector | Click → dropdown of VN/EN/JA. Select → sets locale cookie, re-renders text (description, copyright, button). Default VN. (FUN_001–004) |
| Google button | Click → `signIn('google')` OAuth flow (FUN_005). While pending → spinner + disabled (FUN_006). Double-click prevented (FUN_008). |
| Success | Redirect to `/` (Home) (FUN_007/009). |
| Failure / cancel / non-Sun* / blocked acct | Stay on `/login`, show error message from `?error=` (FUN_010/015). |
| Already authenticated | Visiting `/login` redirects to `/` (TC_ACC_002, FUN_012). |
| Expired session | No auto-login; Login shown (FUN_013). |

## Acceptance criteria
- Renders all 6 design elements, faithful to brand image + layout, mobile-first responsive.
- Only Google sign-in present (TC_ACC_003).
- Language switch updates all localized strings live.
- Loading + double-click-prevention on the button.
- Domain restriction surfaces a readable error.

## Out of scope
- Real notification/profile data. Pixel device chrome.
