# Tasks: Hệ thống giải thưởng (Awards Information)

**Frame**: `313:8436-He-thong-giai`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3)
- **|**: File path affected by this task

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Asset preparation, data layer, and shared types

- [x] T001 Create awards-information asset directory and download keyvisual assets from Figma using `get_media_files` tool | public/assets/awards-information/
- [x] T002 [P] Create TypeScript types for AwardDetail and PrizeValue | src/types/awards.ts
- [x] T003 [P] Create static award detail data array (6 categories with full descriptions, award counts, units, and prize values) | src/data/award-details.ts
- [x] T004 [P] Create PinIcon component (location/pin marker for award count indicator, 24×24, gold) | src/components/ui/icons/PinIcon.tsx

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Shared infrastructure required by ALL user stories — Header dynamic active state and scroll tracking hook

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### Header Modification

- [x] T005 Write tests for Header dynamic active state using usePathname mock | src/components/layout/__tests__/Header.test.tsx
- [x] T006 Modify Header to use `usePathname()` for dynamic `isActive` on NavLinks (add `"use client"`) | src/components/layout/Header.tsx

### Scroll Tracking Hook

- [x] T007 Write tests for useActiveSection hook (observe sections, update active ID on intersection, cleanup) | src/hooks/__tests__/useActiveSection.test.ts
- [x] T008 Implement useActiveSection hook using Intersection Observer to track which award section is in viewport | src/hooks/useActiveSection.ts

**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 — Browse Award Details (Priority: P1) 🎯 MVP

**Goal**: 6 award category detail blocks each showing image, title, description, award count with unit, and prize value

**Independent Test**: Navigate to `/awards-information` → scroll through 6 award blocks → each shows image, title, description, count, and prize value → Signature 2025 shows two prize tiers

### Tests (US1)

- [x] T009 [P] [US1] Write tests for AwardDetailBlock (renders image, title, description, count with unit, prize value, Signature 2025 two-tier case) | src/components/awards-information/__tests__/AwardDetailBlock.test.tsx

### Implementation (US1)

- [x] T010 [US1] Create AwardDetailBlock component (image 336×336 with gold border + glow, title, description, pin icon + count row, prize value row, sub-label) | src/components/awards-information/AwardDetailBlock.tsx

**Checkpoint**: Award detail blocks complete and independently testable

---

## Phase 4: User Story 2 — Navigate Between Award Categories via Sidebar (Priority: P1)

**Goal**: Sticky left sidebar with 6 navigation items, click-to-scroll, and scroll-based active state tracking

**Independent Test**: Load page → see sidebar with 6 items → click "Best Manager" → page scrolls to section → sidebar highlights active item → scroll manually → active state updates

### Tests (US2)

- [x] T011 [P] [US2] Write tests for AwardsSidebar (renders 6 items, active state, click triggers scroll, hidden on mobile) | src/components/awards-information/__tests__/AwardsSidebar.test.tsx

### Implementation (US2)

- [x] T012 [US2] Create AwardsSidebar client component (sticky, 178px width, 6 menu items, active state gold + border-bottom, click scrolls to section via anchor, uses useActiveSection hook) | src/components/awards-information/AwardsSidebar.tsx
- [x] T013 [US2] Create AwardsContent component (flex row layout: sidebar 178px + detail blocks flex-1, gap 120px, passes section refs to sidebar) | src/components/awards-information/AwardsContent.tsx

**Checkpoint**: Sidebar navigation complete and independently testable

---

## Phase 5: User Story 3 — View Keyvisual and Page Title (Priority: P2)

**Goal**: ROOT FURTHER keyvisual banner with gradient overlay and "Hệ thống giải thưởng SAA 2025" title section

**Independent Test**: Navigate to `/awards-information` → see hero banner with artwork → see subtitle "Sun* Annual Awards 2025" and main title in gold

### Tests (US3)

- [x] T014 [P] [US3] Write tests for KeyvisualBanner (renders background image, gradient overlay, decorative alt text) | src/components/awards-information/__tests__/KeyvisualBanner.test.tsx

### Implementation (US3)

- [x] T015 [P] [US3] Create KeyvisualBanner component (full-width, 547px height, cover image, bottom-to-top gradient overlay to #00101A) | src/components/awards-information/KeyvisualBanner.tsx
- [x] T016 [P] [US3] Create PageTitle component ("Sun* Annual Awards 2025" subtitle 24px white + "Hệ thống giải thưởng SAA 2025" heading 57px gold with text-shadow) | src/components/awards-information/PageTitle.tsx

**Checkpoint**: Keyvisual and title complete

---

## Phase 6: User Story 4 — Navigate to Sun* Kudos (Priority: P2)

**Goal**: Sun* Kudos promotional banner with "Chi tiết" CTA linking to `/kudos`

**Independent Test**: Scroll past awards → see Kudos banner → click "Chi tiết" → navigate to `/kudos`

### Implementation (US4)

- [x] T017 [US4] Evaluate reuse of existing KudosBanner from Homepage — if compatible, import directly; if not, create AwardsKudosBanner variant | src/components/awards-information/AwardsKudosBanner.tsx (or reuse src/components/homepage/KudosBanner.tsx)

**Checkpoint**: Kudos section complete

---

## Phase 7: User Story 5 — Navigate via Header and Footer (Priority: P3)

**Goal**: Header shows "Awards Information" as active nav item; Footer links work

**Independent Test**: Load page → header "Awards Information" has gold active state → footer links navigate correctly

### Implementation (US5)

- [x] T018 [US5] Verify Header renders correctly on awards-information page with "Awards Information" active (covered by Phase 2 Header fix; no new component needed — just integration verification)

**Checkpoint**: Header/Footer navigation verified

---

## Phase 8: User Story 6 — Deep Link to Specific Award (Priority: P2)

**Goal**: Support URL hash deep linking (e.g., `/awards-information#top-talent`) from Homepage award cards

**Independent Test**: Navigate to `/awards-information#best-manager` → page scrolls to Best Manager section → sidebar shows Best Manager as active

### Implementation (US6)

- [x] T019 [US6] Add deep link scroll support in AwardsContent — on mount, read URL hash, scroll to matching section ID, set sidebar active state | src/components/awards-information/AwardsContent.tsx

**Checkpoint**: Deep linking complete

---

## Phase 9: Page Assembly & Integration

**Purpose**: Wire all components together into the awards-information page

- [x] T020 Create awards-information page assembling: Header → KeyvisualBanner → KV Logo → PageTitle → AwardsContent (sidebar + blocks) → KudosBanner → Footer → WidgetButton | src/app/awards-information/page.tsx
- [x] T021 Add KV logo section between keyvisual and title (ROOT FURTHER logo image centered, reuse from Homepage or new asset) | src/components/awards-information/KVLogo.tsx

**Checkpoint**: Full page renders with all sections

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Responsive design, accessibility, performance

- [x] T022 [P] Responsive adjustments — mobile: hide sidebar, stack award blocks vertically, reduce padding/gaps; tablet: smaller images (260px), narrower sidebar (150px) | All awards-information components
- [x] T023 [P] Accessibility audit — keyboard navigation for sidebar items, proper heading hierarchy (h1 for page title, h2 for award titles), alt text for all images, aria-labels | All awards-information components
- [x] T024 [P] Performance optimization — keyvisual image uses `priority` loading, award images use lazy loading, verify LCP < 2.5s | src/app/awards-information/page.tsx
- [x] T025 Run all tests and verify passing | `yarn vitest run`

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup) ──────────────► Phase 2 (Foundation)
                                       │
                                       ▼
                    ┌──────────────────────────────────────┐
                    │  Phase 3 (US1) ◄──► Phase 5 (US3)   │
                    │  (P1 + P2 stories can run in parallel)│
                    └──────────────────────────────────────┘
                                       │
                                       ▼
                    ┌──────────────────────────────────────┐
                    │  Phase 4 (US2) — depends on US1      │
                    │  (needs AwardDetailBlock for layout)  │
                    └──────────────────────────────────────┘
                                       │
                                       ▼
                    ┌──────────────────────────────────────┐
                    │  Phase 6 (US4) ◄──► Phase 7 (US5)   │
                    │       ◄──► Phase 8 (US6)             │
                    │  (P2/P3 stories can run in parallel)  │
                    └──────────────────────────────────────┘
                                       │
                                       ▼
                              Phase 9 (Assembly)
                                       │
                                       ▼
                              Phase 10 (Polish)
```

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD)
- Leaf components before composite components
- Story complete before marking checkpoint

### Parallel Opportunities

- **Phase 1**: T002, T003, T004 can all run in parallel
- **Phase 2**: T005→T006 sequential (test then implement); T007→T008 sequential; but Header and Hook tracks are parallel
- **Phase 3 + Phase 5**: US1 (award blocks) and US3 (keyvisual/title) can start in parallel after Phase 2
- **Phase 5**: T015 and T016 can run in parallel (different files)
- **Phase 6–8**: US4, US5, US6 can all start in parallel
- **Phase 10**: All polish tasks (T022–T024) can run in parallel

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (US1 — Award Detail Blocks) — **this is the MVP**
3. **STOP and VALIDATE**: 6 award blocks render with correct data
4. Continue with Phase 4 (US2 — Sidebar) + Phase 5 (US3 — Keyvisual)

### Incremental Delivery

1. Setup + Foundation → validate Header fix + hook
2. Add Award Detail Blocks (US1) → Test → Visual check
3. Add Sidebar Navigation (US2) → Test → Visual check
4. Add Keyvisual + Title (US3) → Test → Visual check
5. Add Kudos + Deep Links + Header/Footer (US4, US5, US6) → Test
6. Assemble page → Polish → Final validation

---

## Summary

| Metric | Value |
|--------|-------|
| **Total Tasks** | 25 |
| **Phase 1 (Setup)** | 4 tasks |
| **Phase 2 (Foundation)** | 4 tasks |
| **US1 (Award Details)** | 2 tasks |
| **US2 (Sidebar)** | 3 tasks |
| **US3 (Keyvisual/Title)** | 3 tasks |
| **US4 (Kudos)** | 1 task |
| **US5 (Header/Footer)** | 1 task |
| **US6 (Deep Links)** | 1 task |
| **Assembly** | 2 tasks |
| **Polish** | 4 tasks |
| **Parallel opportunities** | 12 tasks marked [P] |
| **MVP scope** | Phase 1 + 2 + 3 (10 tasks) |

---

## Notes

- All new components use Server Components by default; only `AwardsSidebar` and modified `Header` need `"use client"`
- Award data is hardcoded in `src/data/award-details.ts` — no API calls needed
- Reuse existing Homepage components: Header, Footer, KudosBanner, WidgetButton, ArrowUpRightIcon
- Award images reuse existing `public/assets/homepage/award-*.png` — no re-download needed
- SVN-Gotham font not available — use Montserrat bold as fallback for main page title
- Signature 2025 - Creator is special: displays two prize tiers (individual + team)
- Sidebar hidden on mobile; content stacks vertically
- Commit after each task or logical group
- Run tests before moving to next phase
