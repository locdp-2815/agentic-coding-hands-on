# Phase 09 — Integration, Responsive QA, Deliver

**Priority**: P0 · **Status**: pending · **Track**: qa · **Depends**: 08

## Goal
Wire everything together, verify responsiveness + faithfulness, then deliver.

## Steps
1. Integration pass: header session state flows to Homepage + Login; locale switch consistent across screens; CTA/card/footer links all resolve.
2. Responsive QA: Login mobile-first; Homepage desktop 3-col / tablet 2-col / mobile 1-col (ID-7/15/16). Visual check vs MoMorph via Playwright screenshots (optional).
3. Faithfulness check vs MoMorph frames (Login + Homepage) — colors, spacing, type.
4. `reviewer` agent → code quality/security/architecture pass.
5. Delivery: `project-manager` (sync plan), `doc-writer` (docs/ + spec layer), evidence gate, then commit via `git-manager`, then `/tkm:write-journal`.

## Success criteria
- All phase success criteria met; build/lint/tests green; review approved.
- Screens faithful + responsive; no broken links; no secrets committed.
