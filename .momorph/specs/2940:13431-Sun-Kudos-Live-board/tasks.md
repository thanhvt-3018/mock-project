# Tasks: Sun* Kudos - Live Board

**Frame**: `2940:13431-Sun-Kudos-Live-board`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, etc.)
- **|**: File path affected by this task

---

## Phase 1: Setup (Asset Preparation)

**Purpose**: Download assets and create icon components needed across multiple stories

- [x] T001 Download KV banner background image from Figma and save to public/assets/kudos/ | public/assets/kudos/
- [x] T002 [P] Create HeartIcon component (outline + filled variants via props) | src/components/ui/icons/HeartIcon.tsx
- [x] T003 [P] Create SearchIcon component (magnifier icon) | src/components/ui/icons/SearchIcon.tsx
- [x] T004 [P] Create ChevronLeftIcon component (carousel prev) | src/components/ui/icons/ChevronLeftIcon.tsx
- [x] T005 [P] Create ChevronRightIcon component (carousel next) | src/components/ui/icons/ChevronRightIcon.tsx
- [x] T006 [P] Create PlayIcon component (video play overlay) | src/components/ui/icons/PlayIcon.tsx
- [x] T007 [P] Create GiftIcon component (secret box button) | src/components/ui/icons/GiftIcon.tsx
- [x] T008 [P] Create LinkIcon component (copy link button) | src/components/ui/icons/LinkIcon.tsx

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Types, mock data, and shared components required by ALL user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T009 Create TypeScript types for Kudos feature (KudoPost, UserInfo, UserStats, Hashtag, Department, SecretBoxStatus, RecentGiftRecipient, HighlightKudo, SpotlightName) | src/types/kudos.ts
- [x] T010 Create mock data for development and testing (5 mock posts, highlight kudos, stats, spotlight names, recent gifts, hashtags, departments) | src/data/mock-kudos.ts
- [x] T011 Write tests for SectionHeader component | src/components/kudos/__tests__/SectionHeader.test.tsx
- [x] T012 Create SectionHeader component (subtitle + gold divider + heading, reused 3 times on page) | src/components/kudos/SectionHeader.tsx

**Checkpoint**: Foundation ready — types, mock data, and shared components available for all stories

---

## Phase 3: User Story 1 — Browse All Kudos Feed (Priority: P1) 🎯 MVP

**Goal**: Display a paginated feed of Kudo posts with sender/receiver info, content, images, hashtags, and action bar

**Independent Test**: Navigate to `/kudos` → see "ALL KUDOS" heading → list of Kudo posts → each post shows sender, receiver, timestamp, category, content, images, hashtags, heart count, copy link button

### Tests (US1)

- [x] T013 [P] [US1] Write tests for KudoPostSender component | src/components/kudos/__tests__/KudoPostSender.test.tsx
- [x] T014 [P] [US1] Write tests for KudoPostMedia component | src/components/kudos/__tests__/KudoPostMedia.test.tsx
- [x] T015 [P] [US1] Write tests for KudoPostActions component | src/components/kudos/__tests__/KudoPostActions.test.tsx
- [x] T016 [P] [US1] Write tests for KudoPost component | src/components/kudos/__tests__/KudoPost.test.tsx

### Frontend (US1)

- [x] T017 [P] [US1] Create KudoPostSender component (sender/receiver avatars, names, departments, star rating, timestamp, category badge) | src/components/kudos/KudoPostSender.tsx
- [x] T018 [P] [US1] Create KudoPostMedia component (image gallery row with thumbnails, video thumbnail with PlayIcon overlay) | src/components/kudos/KudoPostMedia.tsx
- [x] T019 [P] [US1] Create KudoPostActions component (heart icon + count, copy link button) | src/components/kudos/KudoPostActions.tsx
- [x] T020 [US1] Create KudoPost component (composes KudoPostSender + content + hashtags + KudoPostMedia + KudoPostActions) | src/components/kudos/KudoPost.tsx
- [x] T021 [US1] Create KudosFeed component (list of KudoPosts with mock data, pagination placeholder) | src/components/kudos/KudosFeed.tsx
- [x] T022 [US1] Create AllKudosSection component (SectionHeader + flex row layout: feed left + sidebar placeholder right) | src/components/kudos/AllKudosSection.tsx

**Checkpoint**: All Kudos feed renders with mock data, each post shows all sections

---

## Phase 4: User Story 2 — View Personal Stats & Secret Box (Priority: P1)

**Goal**: Display personal stats sidebar with kudos received/sent, hearts, Secret Boxes, and recent gift recipients list

**Independent Test**: See right sidebar → "Số Kudos bạn nhận được: 25" → "Mở Secret Box 🎁" button → "10 SUNNER NHẬN QUÀ MỚI NHẤT" list

### Tests (US2)

- [x] T023 [P] [US2] Write tests for StatsCard component | src/components/kudos/__tests__/StatsCard.test.tsx
- [x] T024 [P] [US2] Write tests for RecentGiftsList component | src/components/kudos/__tests__/RecentGiftsList.test.tsx

### Frontend (US2)

- [x] T025 [P] [US2] Create StatsCard component (5 stat rows with labels/values + divider + "Mở Secret Box" button with GiftIcon) | src/components/kudos/StatsCard.tsx
- [x] T026 [P] [US2] Create RecentGiftsList component (title + up to 10 Sunner items with gold-bordered avatar, name, gift description) | src/components/kudos/RecentGiftsList.tsx
- [x] T027 [US2] Create KudosStatsSidebar component (composes StatsCard + RecentGiftsList, sticky positioning at top: 100px) | src/components/kudos/KudosStatsSidebar.tsx
- [x] T028 [US2] Wire KudosStatsSidebar into AllKudosSection (replace sidebar placeholder with actual sidebar, hidden on mobile) | src/components/kudos/AllKudosSection.tsx

**Checkpoint**: Feed + sidebar both render with mock data, sidebar is sticky

---

## Phase 5: User Story 3 — View Highlight Kudos Carousel (Priority: P2)

**Goal**: Display a carousel of top-liked kudos with filter dropdowns for hashtag and department

**Independent Test**: See "HIGHLIGHT KUDOS" heading → carousel of 5 cards → navigate with arrows → pagination shows "2/5" → filter dropdowns work

### Tests (US3)

- [x] T029 [P] [US3] Write tests for HighlightKudoCard component | src/components/kudos/__tests__/HighlightKudoCard.test.tsx
- [x] T030 [P] [US3] Write tests for KudosCarousel component | src/components/kudos/__tests__/KudosCarousel.test.tsx
- [x] T031 [P] [US3] Write tests for FilterDropdown component | src/components/kudos/__tests__/FilterDropdown.test.tsx

### Frontend (US3)

- [x] T032 [P] [US3] Create HighlightKudoCard component (compact card: sender/receiver info, content snippet, heart count, "Xem chi tiết" link) | src/components/kudos/HighlightKudoCard.tsx
- [x] T033 [US3] Create KudosCarousel component (CSS transform-based sliding, prev/next arrows with ChevronLeft/RightIcon, pagination indicator "N/M") | src/components/kudos/KudosCarousel.tsx
- [x] T034 [P] [US3] Create FilterDropdown component (reusable dropdown with label, chevron, option list from mock data) | src/components/kudos/FilterDropdown.tsx
- [x] T035 [US3] Create HighlightKudos section component (SectionHeader + filter row with 2 FilterDropdowns + KudosCarousel) | src/components/kudos/HighlightKudos.tsx

**Checkpoint**: Highlight section renders with carousel navigation and filter dropdowns

---

## Phase 6: User Story 6 — Hero Banner & Input Bar (Priority: P3)

**Goal**: Display KV hero banner with KUDOS logo, title, kudos input bar, and search bar

**Independent Test**: See hero banner with KV background → "KUDOS" logo text → input pill "Hôm nay, bạn muốn gửi lời cảm ơn..." → search pill

### Tests (US6)

- [x] T036 [P] [US6] Write tests for KudosHeroBanner component | src/components/kudos/__tests__/KudosHeroBanner.test.tsx

### Frontend (US6)

- [x] T037 [P] [US6] Create KudosInputBar component (pill shape with PencilIcon, gold border, placeholder text, click handler) | src/components/kudos/KudosInputBar.tsx
- [x] T038 [P] [US6] Create KudosSearchBar component (pill shape with SearchIcon, placeholder text) | src/components/kudos/KudosSearchBar.tsx
- [x] T039 [US6] Create KudosHeroBanner component (KV background image, "KUDOS" display title, KudosInputBar + KudosSearchBar row) | src/components/kudos/KudosHeroBanner.tsx

**Checkpoint**: Hero banner renders with input bar and search bar

---

## Phase 7: User Story 4 — Interact with Kudos (Heart & Copy Link) (Priority: P2)

**Goal**: Enable heart toggle (optimistic UI) and copy link functionality on kudos posts

**Independent Test**: Click heart → count increments, heart turns red → click again → reverts → click "Copy Link" → copied to clipboard

### Tests (US4)

- [x] T040 [P] [US4] Write tests for HeartButton component | src/components/kudos/__tests__/HeartButton.test.tsx
- [x] T041 [P] [US4] Write tests for CopyLinkButton component | src/components/kudos/__tests__/CopyLinkButton.test.tsx
- [x] T042 [P] [US4] Write tests for useHeartToggle hook | src/hooks/__tests__/useHeartToggle.test.ts

### Frontend (US4)

- [x] T043 [US4] Create useHeartToggle hook (optimistic state toggle, count increment/decrement, mock API call with rollback on failure) | src/hooks/useHeartToggle.ts
- [x] T044 [US4] Create HeartButton component (HeartIcon filled/outline toggle, count display, uses useHeartToggle) | src/components/kudos/HeartButton.tsx
- [x] T045 [US4] Create CopyLinkButton component (LinkIcon + "Copy Link" text, clipboard API, visual feedback on copy) | src/components/kudos/CopyLinkButton.tsx
- [x] T046 [US4] Wire HeartButton and CopyLinkButton into KudoPostActions (replace static heart/link with interactive components) | src/components/kudos/KudoPostActions.tsx
- [x] T047 [US4] Wire HeartButton into HighlightKudoCard action bar | src/components/kudos/HighlightKudoCard.tsx

**Checkpoint**: Heart toggle and copy link work in both feed posts and highlight cards

---

## Phase 8: User Story 5 — View Spotlight Board (Priority: P2)

**Goal**: Display an interactive name visualization board with total kudos counter and search

**Independent Test**: See "SPOTLIGHT BOARD" heading → "388 KUDOS" counter → names scattered → search bar filters/highlights names

### Tests (US5)

- [x] T048 [P] [US5] Write tests for SpotlightBoard component | src/components/kudos/__tests__/SpotlightBoard.test.tsx

### Frontend (US5)

- [x] T049 [US5] Create SpotlightBoard component (large "388 KUDOS" counter in semi-transparent gold, name scatter using CSS absolute positioning with mock names, search bar overlay, SectionHeader) | src/components/kudos/SpotlightBoard.tsx

**Checkpoint**: Spotlight board renders with mock names and search functionality

---

## Phase 9: Page Assembly & Integration

**Purpose**: Assemble all sections into the /kudos page route

- [x] T050 Create /kudos page.tsx assembling: Header → KudosHeroBanner → HighlightKudos → SpotlightBoard → AllKudosSection → Footer + WidgetButton | src/app/kudos/page.tsx
- [x] T051 Verify page renders all sections correctly with mock data and run all tests | src/app/kudos/page.tsx

**Checkpoint**: Full page renders at /kudos with all sections using mock data

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Responsive design, accessibility, performance, and final quality pass

- [x] T052 [P] Add responsive layout for mobile: hide sidebar, single-column feed, adjust carousel card count | src/components/kudos/
- [x] T053 [P] Add responsive layout for tablet: sidebar below feed, 2-column adjust | src/components/kudos/
- [x] T054 [P] Add accessibility attributes (aria-labels on interactive elements, keyboard navigation for carousel arrows, focus management) | src/components/kudos/
- [x] T055 [P] Add loading skeleton placeholders for data-dependent sections (feed, stats, carousel) | src/components/kudos/
- [x] T056 Performance optimization: lazy load images in feed (next/image priority for hero), optimize carousel re-renders | src/components/kudos/
- [x] T057 Run full test suite and verify all tests pass | -

**Checkpoint**: All tasks complete, tests passing, page polished and responsive

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — can start immediately
- **Phase 2 (Foundation)**: Depends on Phase 1 (icons needed by components)
- **Phases 3–4 (US1 + US2)**: Depend on Phase 2 — these are P1 MVP stories
- **Phase 5 (US3 Carousel)**: Depends on Phase 2
- **Phase 6 (US6 Hero)**: Depends on Phase 1 (icons)
- **Phase 7 (US4 Interactions)**: Depends on Phases 3 + 5 (needs KudoPostActions + HighlightKudoCard)
- **Phase 8 (US5 Spotlight)**: Depends on Phase 2
- **Phase 9 (Assembly)**: Depends on all story phases (3–8)
- **Phase 10 (Polish)**: Depends on Phase 9

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD)
- Sub-components before composite components
- Composite components before page integration
- Story complete before moving to next priority

### Parallel Opportunities

- **Phase 1**: All icon components (T002–T008) can run in parallel
- **Phase 2**: T011 (tests) can start once T009 (types) is done; T010 (mock data) parallels T011
- **Phase 3 (US1)**: T013–T016 (tests) in parallel, then T017–T019 (sub-components) in parallel
- **Phase 4 (US2)**: T023–T024 (tests) in parallel, T025–T026 (components) in parallel
- **Phase 5 (US3)**: T029–T031 (tests) in parallel, T032 + T034 (cards + dropdown) in parallel
- **Phase 6 (US6)**: T036 (test) + T037–T038 (components) in parallel
- **Phase 7 (US4)**: T040–T042 (tests) in parallel
- **Phase 10**: T052–T055 all target different concerns and can run in parallel

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (US1: Feed) + Phase 4 (US2: Sidebar)
3. **STOP and VALIDATE**: Feed + Sidebar render with mock data
4. Continue with Phases 5–8 (remaining stories)
5. Phase 9 (Assembly) + Phase 10 (Polish)

### Incremental Delivery

1. Setup + Foundation → Types + Mock Data + Icons
2. US1 (Feed) → Test independently → US2 (Sidebar) → Test → MVP done
3. US3 (Carousel) + US6 (Hero) → Test
4. US4 (Interactions) → Test
5. US5 (Spotlight) → Test
6. Assembly → Polish → Final validation

---

## Notes

- **Mock-first approach**: All UI built against mock data. API integration is a separate future phase.
- **TDD mandatory**: Constitution requires tests before implementation for all components.
- **Existing components reused**: Header, Footer, WidgetButton, PencilIcon, ChevronDownIcon, ArrowUpRightIcon
- **No new npm dependencies** for MVP phases. Spotlight Board (Phase 8) may need a visualization library in future enhancement.
- **Carousel is custom**: CSS `transform: translateX()` + React state, no external library.
- **SVN-Gotham font**: Falls back to Montserrat bold for display headings.
- Total tasks: **57**
