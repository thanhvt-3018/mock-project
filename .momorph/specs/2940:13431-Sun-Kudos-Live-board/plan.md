# Implementation Plan: Sun* Kudos - Live Board

**Frame**: `2940:13431-Sun-Kudos-Live-board`
**Date**: 2026-03-10
**Spec**: `specs/2940:13431-Sun-Kudos-Live-board/spec.md`

---

## Summary

The Sun* Kudos Live Board is a data-driven appreciation page with three major sections: a Highlight Kudos carousel (top-liked posts with filters), a Spotlight Board (interactive name word cloud), and an All Kudos feed with a personal stats sidebar. The page requires API integration for kudos data, user stats, hearts, and filtering. This is significantly more complex than previous pages (Homepage, Awards Information) due to client-side interactivity, API data fetching, real-time state (hearts), carousel logic, and the Spotlight visualization.

**Approach**: Build with mock/static data first for the UI layer, then integrate APIs. Server Components for layout, Client Components for interactive elements (carousel, hearts, filters, spotlight, stats).

---

## Technical Context

**Language/Framework**: TypeScript 5.x / Next.js 15 (App Router)
**Primary Dependencies**: React 19, TailwindCSS 4.x, next/image, next/font
**Database**: Supabase (PostgreSQL) — read-only from this page
**Testing**: Vitest 4.x + @testing-library/react + @testing-library/user-event + jsdom
**State Management**: React useState/useReducer for local state; no global state library needed
**API Style**: REST (Supabase client + Next.js API routes)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (PascalCase components, camelCase hooks)
- [x] Uses approved libraries and patterns (Next.js, TailwindCSS, Supabase)
- [x] Adheres to folder structure guidelines (`src/components/kudos/`, `src/types/`, `src/hooks/`)
- [x] Meets security requirements (authenticated API calls via Supabase Auth)
- [x] Follows testing standards (TDD with Vitest, tests before implementation)

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| Possible D3.js or canvas library for Spotlight | Word cloud with 100+ names needs performant rendering | Pure CSS/HTML scatter would not scale or support zoom/pan |

**Note**: The Spotlight Board (US5) may require a new dependency. If so, evaluate `@visx/wordcloud`, `d3-cloud`, or a custom SVG approach. This should be decided during Phase 5 implementation. For MVP, a simplified CSS-based scatter can be used.

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based — all Kudos components in `src/components/kudos/`
- **Styling Strategy**: Tailwind utility classes exclusively, matching existing codebase patterns
- **Data Fetching**:
  - Initial page data via Server Components (SSR) for kudos feed and highlights
  - Client-side fetching for: heart toggles, filter changes, pagination, user stats
  - Custom hooks: `useKudosFeed`, `useHighlightKudos`, `useUserStats`, `useHeartToggle`
- **Carousel**: Custom implementation using CSS transforms + React state (no external carousel library)

### Backend Approach

- **API Design**: Supabase client calls wrapped in service functions in `src/services/kudos.ts`
- **Data Access**: Direct Supabase client queries (read-heavy page, no complex writes except hearts)
- **Validation**: Zod for API response validation at boundary

### Integration Points

- **Existing Services**: Supabase Auth (user context), Supabase Database (kudos, users, hearts tables)
- **Shared Components**: Header, Footer, WidgetButton, PencilIcon, ChevronDownIcon, ArrowUpRightIcon from existing codebase
- **New Shared Components**: SectionHeader (reusable across 3 sections), UserAvatar, HeartButton

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/2940:13431-Sun-Kudos-Live-board/
├── spec.md              # Feature specification
├── plan.md              # This file
├── design-style.md      # Design specifications
└── tasks.md             # Task breakdown (next step)
```

### Source Code (affected areas)

```text
src/
├── app/
│   └── kudos/
│       └── page.tsx                          # Kudos page (Server Component)
├── components/
│   ├── kudos/                                # Feature components
│   │   ├── KudosHeroBanner.tsx               # Hero banner with KV, title, inputs
│   │   ├── KudosInputBar.tsx                 # Pill input (opens compose dialog) [client]
│   │   ├── KudosSearchBar.tsx                # Search input for profiles [client]
│   │   ├── SectionHeader.tsx                 # Reusable section header
│   │   ├── HighlightKudos.tsx                # Highlight section container [client]
│   │   ├── KudosCarousel.tsx                 # Carousel with arrows + pagination [client]
│   │   ├── HighlightKudoCard.tsx             # Individual highlight card
│   │   ├── FilterDropdown.tsx                # Hashtag/Department dropdown [client]
│   │   ├── SpotlightBoard.tsx                # Interactive word cloud board [client]
│   │   ├── AllKudosSection.tsx               # Feed + sidebar layout
│   │   ├── KudosFeed.tsx                     # Feed list with pagination [client]
│   │   ├── KudoPost.tsx                      # Individual post card
│   │   ├── KudoPostSender.tsx                # Sender/receiver avatar+info block
│   │   ├── KudoPostMedia.tsx                 # Image gallery + video thumbnail
│   │   ├── KudoPostActions.tsx               # Heart + Copy Link bar [client]
│   │   ├── HeartButton.tsx                   # Heart toggle with optimistic update [client]
│   │   ├── CopyLinkButton.tsx                # Copy link with feedback [client]
│   │   ├── KudosStatsSidebar.tsx             # Stats + Secret Box + Recent gifts [client]
│   │   ├── StatsCard.tsx                     # Personal stats display
│   │   ├── RecentGiftsList.tsx               # 10 Sunner nhận quà
│   │   └── __tests__/                        # Test files
│   │       ├── KudoPost.test.tsx
│   │       ├── HeartButton.test.tsx
│   │       ├── KudosCarousel.test.tsx
│   │       ├── StatsCard.test.tsx
│   │       ├── SectionHeader.test.tsx
│   │       └── ...
│   └── ui/
│       └── icons/
│           ├── HeartIcon.tsx                  # New: heart outline/filled
│           ├── SearchIcon.tsx                 # New: search magnifier
│           ├── ChevronLeftIcon.tsx            # New: carousel prev
│           ├── ChevronRightIcon.tsx           # New: carousel next
│           ├── PlayIcon.tsx                   # New: video play overlay
│           ├── GiftIcon.tsx                   # New: secret box button
│           └── ZoomIcon.tsx                   # New: spotlight controls
├── hooks/
│   ├── useKudosFeed.ts                       # Pagination + fetch kudos feed
│   ├── useHighlightKudos.ts                  # Fetch + filter highlight kudos
│   ├── useUserStats.ts                       # Fetch user personal stats
│   ├── useHeartToggle.ts                     # Optimistic heart toggle
│   └── __tests__/
│       ├── useKudosFeed.test.ts
│       ├── useHeartToggle.test.ts
│       └── ...
├── services/
│   └── kudos.ts                              # Supabase API service functions
├── types/
│   └── kudos.ts                              # Kudos, KudoPost, UserStats types
└── data/
    └── mock-kudos.ts                         # Mock data for development/testing
```

### Modified Files

| File | Changes |
|------|---------|
| `src/components/layout/Header.tsx` | Already supports dynamic active state via `usePathname()` — `/kudos` will auto-highlight "Sun* Kudos" |

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| (none new for MVP) | — | All current deps sufficient for Phases 0–4 |
| TBD: visualization lib | — | Only if Spotlight Board (Phase 5) needs canvas/SVG library |

---

## Implementation Strategy

### Phase Breakdown

#### Phase 0: Asset Preparation
- Download required KV banner/media assets from Figma using `get_media_files`
- Create new icon components (HeartIcon, SearchIcon, ChevronLeftIcon, ChevronRightIcon, PlayIcon, GiftIcon, ZoomIcon)
- Organize assets in `public/assets/kudos/`

#### Phase 1: Foundation (Types, Mock Data, Shared Components)
- Create TypeScript types in `src/types/kudos.ts` (KudoPost, UserInfo, UserStats, Hashtag, Department, SecretBoxStatus, RecentGiftRecipient)
- Create mock data in `src/data/mock-kudos.ts` (5 mock posts, stats, highlights)
- Create SectionHeader component (reused 3 times on page)
- Create UserAvatar component (reused in posts, sidebar, highlights)

#### Phase 2: Core Features — US1 (All Kudos Feed) + US2 (Stats Sidebar) 🎯 MVP
- **TDD**: Write tests for KudoPost, KudoPostSender, KudoPostMedia, KudoPostActions
- Implement KudoPost component (sender/receiver, timestamp, category, content, images, hashtags, action bar)
- Implement KudosFeed component (list of KudoPosts with mock data)
- Implement StatsCard component (5 stat rows + divider + Secret Box button)
- Implement RecentGiftsList component (10 Sunner items)
- Implement KudosStatsSidebar (composes StatsCard + RecentGiftsList, sticky)
- Implement AllKudosSection (flex row: feed + sidebar)
- **Checkpoint**: Full feed with sidebar renders using mock data

#### Phase 3: Core Features — US3 (Highlight Carousel) + US6 (Input Bar)
- **TDD**: Write tests for KudosCarousel, HighlightKudoCard, FilterDropdown
- Implement HighlightKudoCard (compact card variant)
- Implement KudosCarousel (CSS transform-based sliding, prev/next arrows, pagination)
- Implement FilterDropdown (reusable for Hashtag and Phòng ban)
- Implement HighlightKudos section (header + filters + carousel)
- Implement KudosHeroBanner (KV image, title, KUDOS logo, input bar, search bar)
- Implement KudosInputBar (pill shape, click handler placeholder)
- Implement KudosSearchBar (pill shape with search icon)
- **Checkpoint**: Hero + Highlight section renders with carousel navigation

#### Phase 4: Interactions — US4 (Heart & Copy Link)
- **TDD**: Write tests for HeartButton, CopyLinkButton, useHeartToggle
- Implement HeartButton (toggle filled/outline, optimistic count update)
- Implement CopyLinkButton (clipboard API + visual feedback)
- Implement useHeartToggle hook (optimistic state + mock API call)
- Wire into KudoPost and HighlightKudoCard action bars
- **Checkpoint**: Heart toggle and copy link work in feed and carousel

#### Phase 5: Spotlight Board — US5
- **TDD**: Write tests for SpotlightBoard
- Implement SpotlightBoard with simplified approach:
  - Large "388 KUDOS" counter (SVN-Gotham/Montserrat fallback, 140px, semi-transparent gold)
  - Name scatter using CSS absolute positioning (MVP) or SVG (enhanced)
  - Search bar overlay (filter/highlight names)
  - Pan/zoom controls (optional, stretch goal)
- **Checkpoint**: Spotlight board renders with mock names

#### Phase 6: Page Assembly & Integration
- Create `/kudos/page.tsx` assembling: Header → KudosHeroBanner → HighlightKudos → SpotlightBoard → AllKudosSection → Footer
- Verify responsive behavior at all breakpoints
- Wire in real API calls (replace mock data with Supabase queries) — or keep mocks if backend not ready

#### Phase 7: Polish & Cross-Cutting
- Responsive adjustments (mobile: hide sidebar, single-column; tablet: sidebar below feed)
- Accessibility audit (aria-labels, keyboard navigation for carousel, focus management)
- Performance (lazy loading images in feed, priority loading for hero banner)
- Loading skeletons for data-dependent sections
- Run all tests, verify passing

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Spotlight Board complexity | High | Medium | Start with CSS scatter MVP, upgrade to canvas/SVG later |
| Backend APIs not ready | High | High | Full mock data layer allows complete UI development |
| Carousel performance on mobile | Medium | Medium | CSS transforms + will-change; limit visible cards |
| Heart toggle race conditions | Low | Medium | Optimistic UI with rollback on API failure |
| Large feed (100+ posts) | Medium | Medium | Cursor-based pagination; virtual scrolling if needed |

### Estimated Complexity

- **Frontend**: **High** (carousel, spotlight, feed pagination, heart toggle, responsive sidebar)
- **Backend**: **Medium** (Supabase queries, no complex business logic on this page)
- **Testing**: **Medium** (many interactive components, mock API layer)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: KudoPost renders sender+media+actions correctly; Carousel manages slide state
- [x] **External dependencies**: Supabase API calls for feed, stats, hearts (mocked in tests)
- [ ] **Data layer**: Read-only from this page; covered by API mocks
- [x] **User workflows**: Heart toggle → count update; Filter → carousel update; Carousel navigation

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Heart toggle updates UI instantly, carousel slide state |
| Service ↔ Service | No | No inter-service communication on this page |
| App ↔ External API | Yes | Kudos feed fetch, heart toggle API, stats fetch |
| App ↔ Data Layer | No | Read-only via Supabase client |
| Cross-platform | Yes | Responsive layout: sidebar visibility, carousel card count |

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase client | Mock | Isolated unit tests; no real DB in tests |
| next/image | Mock | Standard jsdom mock (already in project) |
| next/navigation | Mock | Already mocked for usePathname |
| Clipboard API | Mock | Not available in jsdom |
| IntersectionObserver | Mock | Already mocked for useActiveSection |

### Test Scenarios Outline

1. **Happy Path**
   - [x] KudoPost renders all sections (sender, receiver, content, images, hashtags, actions)
   - [x] HeartButton toggles between filled and outline states
   - [x] Carousel navigates forward/backward, shows correct pagination
   - [x] StatsCard displays all 5 stat values correctly
   - [x] SectionHeader renders subtitle + divider + heading

2. **Error Handling**
   - [x] Heart toggle reverts on API failure
   - [x] Copy link shows error feedback if clipboard fails
   - [x] Feed shows empty state when no kudos

3. **Edge Cases**
   - [x] Carousel with fewer than 5 items hides pagination
   - [x] Hashtags truncated at 5 with "..."
   - [x] Stats show "0" for all values when user has no activity

### Tooling & Framework

- **Test framework**: Vitest 4.x + @testing-library/react
- **Supporting tools**: vi.mock for API mocks, vi.useFakeTimers for timeouts
- **CI integration**: `yarn vitest run` in build pipeline

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Core user flows (feed, heart, carousel) | 80%+ | High |
| UI components (KudoPost, StatsCard) | 80%+ | High |
| Edge cases (empty states, truncation) | 70%+ | Medium |
| Spotlight Board | 50%+ | Low (complex, interactive) |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` completed
- [x] `design-style.md` completed
- [ ] API contracts defined — using predicted endpoints from spec; mock data layer enables frontend-first development
- [ ] Database schema — not blocking; using mock data

### External Dependencies

- Supabase project with kudos, users, hearts, secret_boxes tables (can be deferred)
- KV banner background image from Figma assets

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order (Phase 0 → Phase 7)

---

## Notes

- **Mock-first approach**: Since backend APIs are "New" (not yet built), the entire UI layer will be developed against mock data. This allows full UI completion and testing without backend dependency. API integration is a separate phase.
- **Component reuse**: Header, Footer, WidgetButton, and several icons already exist from Homepage/Awards pages. PencilIcon, ChevronDownIcon, ArrowUpRightIcon are already implemented.
- **Carousel without library**: A custom carousel using CSS `transform: translateX()` and React state is preferred over adding a dependency. This keeps the bundle small and gives full control over the design.
- **Spotlight Board simplification**: The word cloud is visually complex. MVP uses CSS absolute positioning with randomized coordinates. A future enhancement could use D3.js or canvas for zoom/pan.
- **No real-time updates**: Per spec's "Out of Scope", WebSocket/Realtime updates for new kudos are deferred. The feed is fetched on page load and via manual pagination.
- **SVN-Gotham font**: Used for display headings ("HIGHLIGHT KUDOS", "SPOTLIGHT BOARD", "ALL KUDOS", "KUDOS" logo). Falls back to Montserrat bold if not available.
