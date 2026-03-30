# Tasks: Homepage SAA

**Frame**: `2167:9026-Homepage-SAA`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [x] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3)
- **|**: File path affected by this task

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Asset preparation, project structure, and shared types/data

- [x] T001 Create homepage asset directories | public/assets/homepage/
- [x] T002 Download and place all media assets from Figma (logos, backgrounds, award images) using `get_media_files` tool | public/assets/homepage/
- [x] T003 [P] Create TypeScript types for AwardCategory, NavItem, EventConfig | src/types/homepage.ts
- [x] T004 [P] Create static award category data array (6 categories: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP) | src/data/awards.ts

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Core hooks, icons, and shared UI components required by ALL user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### Hooks

- [x] T005 Write tests for useCountdown hook (future date, past date, zero state, missing env var) | src/hooks/__tests__/useCountdown.test.ts
- [x] T006 Implement useCountdown hook with minute-level precision (60s interval) | src/hooks/useCountdown.ts

### Icon Components

- [x] T007 [P] Create ArrowUpRightIcon component (↗ for CTAs/links) | src/components/ui/icons/ArrowUpRightIcon.tsx
- [x] T008 [P] Create BellIcon component (notification bell) | src/components/ui/icons/BellIcon.tsx
- [x] T009 [P] Create ChevronDownIcon component (language dropdown) | src/components/ui/icons/ChevronDownIcon.tsx
- [x] T010 [P] Create UserIcon component (profile icon) | src/components/ui/icons/UserIcon.tsx
- [x] T011 [P] Create PencilIcon component (widget button) | src/components/ui/icons/PencilIcon.tsx
- [x] T012 [P] Create SAAMiniIcon component (widget button SAA icon) | src/components/ui/icons/SAAMiniIcon.tsx

**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 — View Homepage and Countdown (Priority: P1) 🎯 MVP

**Goal**: Hero section with ROOT FURTHER branding, countdown timer, event info, and CTA buttons

**Independent Test**: Open homepage → see hero with "ROOT FURTHER" branding → countdown displays remaining days/hours/minutes → event info (date, venue) is visible → CTA buttons work

### Tests (US1)

- [x] T013 [P] [US1] Write tests for HeroSection rendering (background, logo, content visibility) | src/components/homepage/__tests__/HeroSection.test.tsx
- [x] T014 [P] [US1] Write tests for Countdown component (timer display, zero state, hydration) | src/components/homepage/__tests__/Countdown.test.tsx

### Implementation (US1)

- [x] T015 [P] [US1] Create CountdownTile component (single digit tile for days/hours/min) | src/components/homepage/CountdownTile.tsx
- [x] T016 [US1] Create Countdown client component using useCountdown hook, renders 3 CountdownTile instances | src/components/homepage/Countdown.tsx
- [x] T017 [P] [US1] Create EventInfo component (date: 2025.05.16 FRI, venue: Sun* HN Office, livestream note) | src/components/homepage/EventInfo.tsx
- [x] T018 [P] [US1] Create CTAButtons component (ABOUT AWARDS primary + ABOUT KUDOS secondary with ArrowUpRightIcon) | src/components/homepage/CTAButtons.tsx
- [x] T019 [P] [US1] Create ContentBlock component (ROOT FURTHER article text section) | src/components/homepage/ContentBlock.tsx
- [x] T020 [US1] Create HeroSection component composing Countdown, EventInfo, CTAButtons with gradient overlay background | src/components/homepage/HeroSection.tsx

**Checkpoint**: Hero section complete and independently testable

---

## Phase 4: User Story 2 — Browse Award Categories (Priority: P1)

**Goal**: 6 award category cards in a 3×2 responsive grid with navigation to Awards Information page

**Independent Test**: Scroll to "Hệ thống giải thưởng" section → see 6 award cards in grid → each shows image, title, description, "Chi tiết" link → clicking card navigates to `/awards-information#slug`

### Tests (US2)

- [x] T021 [P] [US2] Write tests for AwardCard (render, link href, 2-line truncation, hover state) | src/components/homepage/__tests__/AwardCard.test.tsx
- [x] T022 [P] [US2] Write tests for AwardsSection (renders all 6 cards, grid layout, section header) | src/components/homepage/__tests__/AwardsSection.test.tsx

### Implementation (US2)

- [x] T023 [P] [US2] Create AwardCard component (image with golden glow, title, description with 2-line clamp, "Chi tiết" link with ArrowUpRightIcon) | src/components/homepage/AwardCard.tsx
- [x] T024 [US2] Create AwardsSection component (section header "Hệ thống giải thưởng" + 3×2 responsive grid of AwardCards) | src/components/homepage/AwardsSection.tsx

**Checkpoint**: Awards section complete and independently testable

---

## Phase 5: User Story 3 — Navigate via Header (Priority: P1)

**Goal**: Fixed header with logo, nav links, notification, language selector, and profile icon

**Independent Test**: Load page → header fixed at top with glassmorphism → nav links visible → current page has selected state (gold text, bottom border)

### Implementation (US3)

- [x] T025 [P] [US3] Create NavLink component with selected/hover/normal states (gold text + bottom border for active) | src/components/layout/NavLink.tsx
- [x] T026 [US3] Create Header component with logo, NavLinks (About SAA 2025, Awards Information, Sun* Kudos), BellIcon, language selector (VN/ChevronDown), UserIcon, glassmorphism backdrop | src/components/layout/Header.tsx

**Checkpoint**: Header navigation complete and independently testable

---

## Phase 6: User Story 4 — Explore Sun* Kudos (Priority: P2)

**Goal**: Sun* Kudos promotional banner with background image, content, and CTA navigation

**Independent Test**: Scroll to Kudos section → see "Phong trào ghi nhận", "Sun* Kudos" title, description, "Chi tiết" button → click navigates to Sun* Kudos page

### Implementation (US4)

- [x] T027 [P] [US4] Create KudosBanner component (background image, "Phong trào ghi nhận" label, "Sun* Kudos" title, description, "Chi tiết" CTA button with ArrowUpRightIcon) | src/components/homepage/KudosBanner.tsx

**Checkpoint**: Kudos banner complete and independently testable

---

## Phase 7: User Story 5 — Widget Quick Actions (Priority: P3)

**Goal**: Floating action button at bottom-right corner

**Independent Test**: Scroll anywhere → widget button (pill shape, gold, PencilIcon / SAAMiniIcon) visible at bottom-right fixed position

### Implementation (US5)

- [x] T028 [US5] Create WidgetButton client component (fixed bottom-right, pill shape, gold background, PencilIcon + "/" separator + SAAMiniIcon) | src/components/homepage/WidgetButton.tsx

**Checkpoint**: Widget button complete

---

## Phase 8: User Story 6 — Navigate via Footer (Priority: P3)

**Goal**: Site footer with logo, navigation links, and copyright

**Independent Test**: Scroll to bottom → footer shows logo, nav links (About SAA 2025, Awards Information, Sun* Kudos, Tiêu chuẩn chung), copyright "Bản quyền thuộc về Sun* © 2025"

### Implementation (US6)

- [x] T029 [US6] Create Footer component with SAA logo, nav links (4 items including "Tiêu chuẩn chung"), copyright text in Montserrat Alternates | src/components/layout/Footer.tsx

**Checkpoint**: Footer complete and independently testable

---

## Phase 9: Page Assembly & Integration

**Purpose**: Wire all components together into the homepage

- [x] T030 Assemble full Homepage in page.tsx: Header → HeroSection → ContentBlock → AwardsSection → KudosBanner → Footer → WidgetButton | src/app/page.tsx
- [x] T031 Update layout.tsx metadata (title: "Sun* Annual Awards 2025", description) | src/app/layout.tsx
- [x] T032 Update globals.css with dark theme base styles if needed (body bg #00101A) | src/app/globals.css

**Checkpoint**: Full homepage renders with all sections

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Responsive design, accessibility, performance

- [x] T033 [P] Responsive adjustments — verify mobile (<768px), tablet (768-1023px), desktop (≥1024px) breakpoints for all components
- [x] T034 [P] Accessibility audit — keyboard navigation for all interactive elements, proper heading hierarchy (h1→h2→h3), alt text for all images
- [x] T035 [P] Performance optimization — verify hero image uses `priority` loading, below-fold images use lazy loading, LCP < 2.5s
- [x] T036 Run all tests and verify passing | `yarn vitest run`

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup) ──────────────► Phase 2 (Foundation)
                                       │
                                       ▼
                    ┌──────────────────────────────────────┐
                    │  Phase 3 (US1) ◄──► Phase 4 (US2)   │
                    │       ◄──► Phase 5 (US3)             │
                    │  (All P1 stories can run in parallel) │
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
- Component dependencies: leaf components before composite components
- Story complete before marking checkpoint

### Parallel Opportunities

- **Phase 1**: T003 and T004 can run in parallel
- **Phase 2**: All icon components (T007–T012) can run in parallel; hook test before implementation
- **Phase 3–5**: All P1 user stories can start in parallel after Phase 2
- **Phase 6–8**: All P2/P3 user stories can start in parallel after P1 stories
- **Phase 10**: All polish tasks (T033–T035) can run in parallel

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (US1 — Hero + Countdown) — **this is the MVP**
3. **STOP and VALIDATE**: Hero renders, countdown works, CTAs visible
4. Continue with Phase 4 + 5 (US2 + US3 — Awards + Header)

### Incremental Delivery

1. Setup + Foundation → validate hooks/icons
2. Add Hero Section (US1) → Test → Visual check
3. Add Awards Section (US2) → Test → Visual check
4. Add Header (US3) → Test → Visual check
5. Add Kudos + Widget + Footer (US4, US5, US6) → Test
6. Assemble page → Polish → Final validation

---

## Summary

| Metric | Value |
|--------|-------|
| **Total Tasks** | 36 |
| **Phase 1 (Setup)** | 4 tasks |
| **Phase 2 (Foundation)** | 8 tasks |
| **US1 (Hero/Countdown)** | 8 tasks |
| **US2 (Awards)** | 4 tasks |
| **US3 (Header)** | 2 tasks |
| **US4 (Kudos)** | 1 task |
| **US5 (Widget)** | 1 task |
| **US6 (Footer)** | 1 task |
| **Assembly** | 3 tasks |
| **Polish** | 4 tasks |
| **Parallel opportunities** | 20 tasks marked [P] |
| **MVP scope** | Phase 1 + 2 + 3 (20 tasks) |

---

## Notes

- All components use Server Components by default; only `Countdown` and `WidgetButton` need `"use client"`
- Award data is hardcoded in `src/data/awards.ts` — no API calls needed
- Countdown uses minute-level precision (60s interval), not seconds
- Hero gradient overlay is CSS, not an image (12deg angle)
- Award card golden glow effect via CSS `box-shadow`
- US7 (Switch Language) is deferred — not included in this task breakdown as it requires i18n infrastructure
- Commit after each task or logical group
- Run tests before moving to next phase
