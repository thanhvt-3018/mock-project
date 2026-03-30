# Implementation Plan: Homepage SAA

**Frame**: `2167:9026-Homepage-SAA`
**Date**: 2026-03-10
**Spec**: `specs/2167:9026-Homepage-SAA/spec.md`

---

## Summary

Build the Sun* Annual Awards 2025 homepage — a dark-themed landing page with hero section (countdown timer, event info, CTAs), 6 award category cards in a responsive grid, Sun* Kudos promotional banner, site-wide header/footer navigation, and a floating widget button. The page is primarily static/presentational with a single dynamic element (countdown timer). All navigation uses Next.js client-side routing.

---

## Technical Context

**Language/Framework**: TypeScript 5.x (strict) / Next.js 15.x (App Router)
**Primary Dependencies**: React 19, TailwindCSS 4.x, Next.js Image
**Database**: N/A (static content, no DB interaction for this page)
**Testing**: Vitest 4.x + Testing Library (unit/integration)
**State Management**: Local useState (countdown only); no global state needed
**API Style**: N/A for MVP (notification/profile APIs are out of scope)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions — PascalCase components, camelCase hooks/utils
- [x] Uses approved libraries and patterns — Next.js 15, TailwindCSS 4, Vitest
- [x] Adheres to folder structure guidelines — `src/components/`, `src/hooks/`, `src/types/`
- [x] Meets security requirements — No user input, no API calls in MVP
- [x] Follows testing standards — TDD with Vitest + Testing Library

**Violations**: None. All implementation uses approved stack.

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based under `src/components/homepage/`, shared UI in `src/components/ui/`
- **Styling Strategy**: TailwindCSS utility classes with design tokens from `design-style.md`
- **Data Fetching**: Server Components by default (static render). Only the `Countdown` component needs `"use client"` for the timer interval
- **Image Optimization**: All images via `next/image` with explicit dimensions and `priority` for hero
- **Routing**: Next.js `<Link>` for all navigation. Award cards link to `/awards-information#slug`

### Key Architectural Choices

1. **Server Components by default** — The page is mostly static. Only `Countdown` and interactive UI (dropdowns, widget) need client hydration.
2. **No global state** — Award data is hardcoded as a constant array. Countdown uses local `useState` + `useEffect`.
3. **Component composition over configuration** — Each section is a standalone component with clear props interface.
4. **Shared layout components** — `Header` and `Footer` will live in `src/components/layout/` for reuse across all pages.

### Integration Points

- **Existing Components**: Reuse `font-[family-name:var(--font-montserrat)]` pattern from `AddLinkDialog`
- **Shared Types**: New `src/types/homepage.ts` for `AwardCategory`, `NavItem` types
- **Assets**: All media (logos, backgrounds, award images) in `public/assets/homepage/`

---

## Project Structure

### Documentation

```text
.momorph/specs/2167:9026-Homepage-SAA/
├── spec.md              # Feature specification
├── design-style.md      # Visual specifications
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### Source Code (New Files)

```text
src/
├── app/
│   └── page.tsx                          # MODIFY — Replace demo with Homepage
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx                    # NEW — Site header with nav
│   │   ├── Footer.tsx                    # NEW — Site footer
│   │   └── NavLink.tsx                   # NEW — Nav link with active state
│   │
│   ├── homepage/
│   │   ├── HeroSection.tsx               # NEW — Hero banner with gradient overlay
│   │   ├── Countdown.tsx                 # NEW — Client component, countdown timer
│   │   ├── CountdownTile.tsx             # NEW — Single digit tile (days/hours/min)
│   │   ├── EventInfo.tsx                 # NEW — Date, venue, livestream info
│   │   ├── CTAButtons.tsx                # NEW — ABOUT AWARDS + ABOUT KUDOS
│   │   ├── ContentBlock.tsx              # NEW — ROOT FURTHER article section
│   │   ├── AwardsSection.tsx             # NEW — Section header + grid
│   │   ├── AwardCard.tsx                 # NEW — Single award category card
│   │   ├── KudosBanner.tsx               # NEW — Sun* Kudos promotional banner
│   │   ├── WidgetButton.tsx              # NEW — Floating action button
│   │   └── __tests__/
│   │       ├── Countdown.test.tsx        # NEW — Timer logic tests
│   │       ├── AwardCard.test.tsx        # NEW — Card render + link tests
│   │       ├── AwardsSection.test.tsx    # NEW — Grid layout tests
│   │       └── HeroSection.test.tsx      # NEW — Hero render tests
│   │
│   └── ui/
│       └── icons/
│           ├── ArrowUpRightIcon.tsx       # NEW — ↗ icon for CTAs/links
│           ├── BellIcon.tsx              # NEW — Notification bell
│           ├── ChevronDownIcon.tsx        # NEW — Language dropdown
│           ├── UserIcon.tsx              # NEW — Profile icon
│           ├── PencilIcon.tsx            # NEW — Widget button icon
│           └── SAAMiniIcon.tsx           # NEW — Widget button SAA icon
│
├── hooks/
│   └── useCountdown.ts                   # NEW — Countdown timer hook
│
├── types/
│   └── homepage.ts                       # NEW — AwardCategory, NavItem, EventConfig
│
└── data/
    └── awards.ts                         # NEW — Static award category data
```

### Modified Files

| File | Changes |
|------|---------|
| `src/app/page.tsx` | Replace AddLink demo with full Homepage |
| `src/app/layout.tsx` | Update metadata (title, description) |
| `src/app/globals.css` | Add dark theme base styles if needed |

### Assets Required

```text
public/assets/homepage/
├── root-further-logo.svg       # Hero "ROOT FURTHER" text logo
├── root-further-text.svg       # Content block "ROOT FURTHER" text
├── hero-bg.jpg                 # Hero background image (compressed)
├── hero-bg-mobile.jpg          # Hero background (mobile optimized)
├── kudos-bg.jpg                # Kudos banner background
├── kudos-logo.svg              # KUDOS text logo
├── saa-logo.svg                # SAA logo (header/footer)
├── award-top-talent.png        # Award card images (6 total)
├── award-top-project.png
├── award-top-project-leader.png
├── award-best-manager.png
├── award-signature-creator.png
└── award-mvp.png
```

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| (none new) | - | All required packages already installed |

---

## Implementation Strategy

### Phase 0: Asset Preparation

- Download all required media assets from Figma using `get_media_files` tool
- Export logos as SVG, photos as optimized JPG/WebP
- Place in `public/assets/homepage/`
- Create `src/data/awards.ts` with static award category data

### Phase 1: Foundation — Types, Hooks, Icons (US-independent)

- Create `src/types/homepage.ts` with `AwardCategory`, `NavItem`, `EventConfig` types
- Create `useCountdown` hook with tests (TDD)
- Create new icon components (ArrowUpRightIcon, BellIcon, ChevronDownIcon, UserIcon, PencilIcon, SAAMiniIcon)

### Phase 2: Layout — Header + Footer (US3, US6)

- Build `Header` component with nav links, notification, language, profile
- Build `Footer` component with logo, links, copyright
- Build `NavLink` component with selected/hover/normal states
- Wire into layout or page
- Tests for nav link active state logic

### Phase 3: Hero Section (US1)

- Build `HeroSection` with background image + gradient overlay
- Build `Countdown` (client component) using `useCountdown` hook
- Build `CountdownTile` for individual digit display
- Build `EventInfo` for date/venue/livestream
- Build `CTAButtons` with primary/secondary variants
- Tests for countdown behavior (future date, past date, zero state)

### Phase 4: Awards Section (US2)

- Build `AwardsSection` with section header and grid
- Build `AwardCard` with image, title, description, "Chi tiết" link
- Wire navigation to `/awards-information#slug`
- Tests for card rendering, link hrefs, 2-line description truncation

### Phase 5: Kudos Banner + Content Block (US4)

- Build `KudosBanner` with background image, content, CTA
- Build `ContentBlock` for ROOT FURTHER article text
- Tests for link navigation

### Phase 6: Widget Button + Polish (US5)

- Build `WidgetButton` (fixed position, pill shape)
- Assemble full page in `src/app/page.tsx`
- Responsive testing and adjustments
- Accessibility audit (keyboard nav, screen reader, contrast)
- Performance optimization (LCP, image loading)

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Large hero image causes slow LCP | Medium | High | Use `next/image` with `priority`, serve WebP, lazy-load below-fold images |
| Award card images not available from Figma export | Low | Medium | Use placeholder images initially, replace when assets are ready |
| Countdown timer causes hydration mismatch | Medium | Medium | Use `suppressHydrationWarning` or render on client only after mount |
| Many components = large bundle | Low | Medium | Server Components by default; only hydrate interactive parts |

### Estimated Complexity

- **Frontend**: Medium-High (many components, responsive, animations)
- **Backend**: None (static page)
- **Testing**: Medium (countdown hook logic, navigation links, responsive)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: Header nav → page routing, Award card → link navigation
- [ ] **External dependencies**: None (no API calls in MVP)
- [ ] **Data layer**: None
- [x] **User workflows**: View page → browse awards → click card → navigate

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Countdown timer updates, nav link active state |
| Service ↔ Service | No | N/A |
| App ↔ External API | No | N/A (out of scope) |
| App ↔ Data Layer | No | N/A |
| Cross-platform | Yes | Responsive: mobile/tablet/desktop rendering |

### Test Environment

- **Environment type**: Local (jsdom via Vitest)
- **Test data strategy**: Hardcoded fixtures for award data, mock dates for countdown
- **Isolation approach**: Each test renders in isolation with fresh state

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Date/Time | Mock `Date.now()` | Control countdown behavior in tests |
| next/image | Auto-mocked by Vitest | Not testing image optimization |
| next/link | Real | Test actual href generation |
| Environment vars | Mock `process.env` | Test countdown with different target dates |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Homepage renders all sections (hero, awards, kudos, footer)
   - [x] Countdown shows correct time remaining for a future date
   - [x] Award cards display all 6 categories with correct data
   - [x] Clicking award card generates correct hash-anchor URL

2. **Error Handling**
   - [x] Countdown gracefully handles missing env variable (shows 00:00:00)
   - [x] Countdown shows 00:00:00 when event date has passed

3. **Edge Cases**
   - [x] "Coming soon" label hidden when countdown reaches zero
   - [x] Award card description truncation at 2 lines
   - [x] Nav link shows selected state for current route

### Tooling & Framework

- **Test framework**: Vitest 4.x + @testing-library/react
- **Supporting tools**: @testing-library/user-event for interaction tests
- **CI integration**: `vitest run` in CI pipeline

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| useCountdown hook | 95%+ | High |
| Award card component | 90%+ | High |
| Navigation logic | 85%+ | High |
| Layout components | 70%+ | Medium |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` completed
- [x] `design-style.md` completed
- [ ] Figma assets exported (Phase 0 task)
- [ ] `NEXT_PUBLIC_EVENT_DATETIME` env variable documented

### External Dependencies

- Figma media assets (logos, backgrounds, award images) — export via MoMorph tools
- Google Fonts: Montserrat (already configured)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** Phase 0 (asset export) immediately as it unblocks all UI work
4. **Begin** Phase 1 (types, hooks, icons) in parallel with asset export

---

## Notes

- The page is the **most visually complex** screen so far — prioritize component reusability since Header/Footer/NavLink/CTAButtons will be shared across other pages (Awards Information, Sun* Kudos)
- Countdown timer uses **minute-level precision** (not seconds) — this means the `setInterval` runs every 60s, not every 1s, reducing re-renders
- The `"use client"` boundary should be as narrow as possible — only `Countdown` and `WidgetButton` need client hydration. Everything else renders as Server Components
- Award category data is **hardcoded** as a static array — no API call needed for MVP. If dynamic loading is added later, refactor to Server Component with `fetch()`
- The hero gradient overlay is a CSS gradient, not an image — implement with Tailwind's `bg-gradient-*` or inline `style` for the specific angle (12deg)
- All 6 award card images need golden ring glow effect — implement with CSS `box-shadow: 0 0 Xpx #FAE287` or a radial gradient overlay
