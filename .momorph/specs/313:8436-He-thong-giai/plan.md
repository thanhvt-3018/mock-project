# Implementation Plan: Hệ thống giải thưởng (Awards Information)

**Frame**: `313:8436-He-thong-giai`
**Date**: 2026-03-10
**Spec**: `specs/313:8436-He-thong-giai/spec.md`

---

## Summary

Build the Awards Information page (`/awards-information`) — a long-scrolling detail page presenting all 6 SAA 2025 award categories with a sticky sidebar navigation. The page reuses the existing Header, Footer, KudosBanner, and icon components from the Homepage, requiring primarily new page-specific components (keyvisual banner, page title, sidebar, award detail blocks) and one modification to the Header (dynamic active nav state via `usePathname()`).

All data is static/hardcoded — no API or database integration needed. The main interactive behavior is the sidebar: click-to-scroll + Intersection Observer for scroll-based active tracking. This requires a single `"use client"` component for the sidebar.

---

## Technical Context

**Language/Framework**: TypeScript 5.x / Next.js 15 (App Router)
**Primary Dependencies**: React 19, TailwindCSS 4.x, next/image, next/link, next/font
**Database**: N/A (all data hardcoded)
**Testing**: Vitest 4.x + @testing-library/react + jsdom
**State Management**: Local state only (useState for active sidebar item)
**API Style**: N/A (static page)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (PascalCase components, camelCase hooks/utils)
- [x] Uses approved libraries and patterns (Next.js App Router, TailwindCSS, Vitest)
- [x] Adheres to folder structure guidelines (`src/components/awards-information/`, `src/app/awards-information/`)
- [x] Meets security requirements (static page, no user input, no API calls)
- [x] Follows testing standards (TDD — tests before implementation)

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| SVN-Gotham font not available | Design uses SVN-Gotham for main title; not a Google Font | Use Montserrat bold as fallback — visually close enough for MVP |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based — new components under `src/components/awards-information/`
- **Styling Strategy**: Tailwind utility classes, consistent with Homepage patterns
- **Data Fetching**: None — Server Components render static data from `src/data/award-details.ts`
- **Client Components**: Only `AwardsSidebar` needs `"use client"` for Intersection Observer + scroll behavior

### Reusable Components from Homepage

| Component | Location | Reuse Strategy |
|-----------|----------|----------------|
| Header | `src/components/layout/Header.tsx` | **Modify** — replace hardcoded `isActive` with `usePathname()` |
| NavLink | `src/components/layout/NavLink.tsx` | **As-is** — already supports `isActive` prop |
| Footer | `src/components/layout/Footer.tsx` | **As-is** |
| KudosBanner | `src/components/homepage/KudosBanner.tsx` | **As-is** or adapt for awards page context |
| ArrowUpRightIcon | `src/components/ui/icons/ArrowUpRightIcon.tsx` | **As-is** |
| WidgetButton | `src/components/homepage/WidgetButton.tsx` | **As-is** |

### Header Modification (Critical)

The current Header hardcodes `isActive={item.href === "/"}`. This must change to dynamically detect the current route:

```tsx
// Before (hardcoded):
isActive={item.href === "/"}

// After (dynamic):
"use client"
import { usePathname } from "next/navigation";
const pathname = usePathname();
isActive={item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)}
```

**Impact**: Header becomes a client component. This is acceptable since it already contains interactive elements (buttons). The NavLink component remains unchanged.

### Integration Points

- **Homepage → Awards Info**: `AwardCard` already links to `/awards-information#${slug}` — deep linking must work
- **Shared Layout**: Header + Footer + WidgetButton shared across pages
- **Asset Reuse**: Same award images from `public/assets/homepage/award-*.png`

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/313:8436-He-thong-giai/
├── spec.md              # Feature specification
├── design-style.md      # Design tokens and visual specs
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### Source Code (affected areas)

```text
# New Files
src/
├── app/awards-information/
│   └── page.tsx                          # Awards Information page (Server Component)
├── components/awards-information/
│   ├── __tests__/
│   │   ├── AwardDetailBlock.test.tsx     # Unit tests for award block
│   │   ├── AwardsSidebar.test.tsx        # Unit tests for sidebar
│   │   └── KeyvisualBanner.test.tsx      # Unit tests for keyvisual
│   ├── KeyvisualBanner.tsx               # Hero banner with gradient overlay
│   ├── PageTitle.tsx                     # "Hệ thống giải thưởng SAA 2025" title section
│   ├── AwardDetailBlock.tsx              # Single award detail (image + content + stats)
│   ├── AwardsSidebar.tsx                 # Sticky sidebar navigation ("use client")
│   └── AwardsContent.tsx                 # Orchestrator: sidebar + detail blocks layout
├── data/
│   └── award-details.ts                  # Extended award data (descriptions, counts, prizes)
├── types/
│   └── awards.ts                         # AwardDetail, PrizeValue types
└── hooks/
    └── useActiveSection.ts               # Intersection Observer hook ("use client")

# Modified Files
src/
├── components/layout/
│   └── Header.tsx                        # Add usePathname() for dynamic active state
└── components/ui/icons/
    └── PinIcon.tsx                       # New icon for award count indicator
```

### New Assets Needed

| Asset | Source | Location |
|-------|--------|----------|
| Keyvisual background | Figma (get_media_files) | `public/assets/awards-information/keyvisual-bg.png` |
| KV Logo | Figma (get_media_files) | `public/assets/awards-information/kv-logo.png` |
| Award images (×6) | **Reuse** from Homepage | `public/assets/homepage/award-*.png` |
| Kudos background | **Reuse** from Homepage | `public/assets/homepage/kudos-bg.png` |

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| None | — | No new dependencies needed |

---

## Implementation Strategy

### Phase Breakdown

#### Phase 0: Asset Preparation
- Download keyvisual background and KV logo from Figma using `get_media_files`
- Organize in `public/assets/awards-information/`
- Verify all Homepage award images are accessible

#### Phase 1: Setup & Data Layer
- Create `src/types/awards.ts` with `AwardDetail` and `PrizeValue` types
- Create `src/data/award-details.ts` with full award data (extended from Homepage `awards.ts`)
- Create `PinIcon` component for award count indicator

#### Phase 2: Foundation — Header Fix + Hook
- **Modify Header** to use `usePathname()` for dynamic active state (affects both pages)
- Create `useActiveSection` hook (Intersection Observer for scroll tracking)
- Write tests for the hook

#### Phase 3: User Story 1 (P1) — Award Detail Blocks
- Write tests for `AwardDetailBlock` component
- Implement `AwardDetailBlock` — image + content + count + prize layout
- Handle Signature 2025 special case (two prize tiers)

#### Phase 4: User Story 2 (P1) — Sidebar Navigation
- Write tests for `AwardsSidebar` component
- Implement `AwardsSidebar` with click-to-scroll and active state tracking
- Implement `AwardsContent` orchestrator (sidebar + blocks layout)

#### Phase 5: User Story 3 (P2) — Keyvisual + Title
- Write tests for `KeyvisualBanner`
- Implement `KeyvisualBanner` with gradient overlay
- Implement `PageTitle` section

#### Phase 6: User Story 4+5+6 (P2/P3) — Kudos + Layout + Deep Links
- Reuse `KudosBanner` from Homepage (or adapt)
- Assemble full page in `src/app/awards-information/page.tsx`
- Implement deep link support (URL hash → scroll to section)

#### Phase 7: Polish
- Responsive adjustments (mobile: hide sidebar, stack blocks; tablet: smaller images)
- Accessibility audit (heading hierarchy, keyboard nav, alt text)
- Performance (priority loading for keyvisual, lazy for award images)
- Run all tests

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Header → client component may affect performance | Low | Low | Header is small; hydration cost minimal |
| SVN-Gotham font unavailable | High | Low | Use Montserrat bold as fallback |
| Intersection Observer timing edge cases | Medium | Medium | Debounce + threshold tuning; fallback to click-only |
| Sidebar sticky behavior on various browsers | Low | Medium | Test across Chrome/Firefox/Safari; CSS `position: sticky` well-supported |

### Estimated Complexity

- **Frontend**: Medium (sidebar interaction, Intersection Observer, responsive layout)
- **Backend**: None
- **Testing**: Medium (need to mock Intersection Observer in tests)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: Sidebar ↔ AwardDetailBlock scroll synchronization
- [ ] **External dependencies**: None (all static)
- [ ] **Data layer**: None (hardcoded)
- [x] **User workflows**: Deep link → scroll → sidebar active state

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Sidebar click → scroll, scroll → active state update |
| Service ↔ Service | No | — |
| App ↔ External API | No | — |
| App ↔ Data Layer | No | — |
| Cross-platform | Yes | Responsive: sidebar hidden on mobile, visible on desktop |

### Test Environment

- **Environment type**: Local (jsdom via Vitest)
- **Test data strategy**: Hardcoded fixtures from `award-details.ts`
- **Isolation approach**: Fresh render per test

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| next/image | Mock | jsdom doesn't support Next.js Image optimization |
| next/link | Mock | Simplify link rendering in tests |
| next/navigation (usePathname) | Mock | Control active route in Header tests |
| IntersectionObserver | Mock | jsdom doesn't support Intersection Observer API |

### Test Scenarios Outline

1. **Happy Path**
   - [x] All 6 award blocks render with correct data (title, count, prize)
   - [x] Sidebar renders 6 items matching award slugs
   - [x] Keyvisual banner renders with gradient overlay
   - [x] Page title shows correct text

2. **Error Handling**
   - [x] Invalid URL hash → page shows from top (no error)

3. **Edge Cases**
   - [x] Signature 2025 renders two prize tiers
   - [x] Sidebar hidden on mobile viewport

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Award detail blocks | 90%+ | High |
| Sidebar navigation | 85%+ | High |
| Keyvisual + title | 80%+ | Medium |
| useActiveSection hook | 90%+ | High |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` created and reviewed
- [x] `design-style.md` created with all visual specs
- [x] Homepage SAA implemented (reusable components ready)
- [x] Award images available in `public/assets/homepage/`
- [ ] Keyvisual assets downloaded from Figma (Phase 0)

### External Dependencies

- None — fully static page with no external API or service calls

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order

---

## Notes

- The page is almost entirely Server Components — only `AwardsSidebar` and modified `Header` need `"use client"`
- The `useActiveSection` hook encapsulates all Intersection Observer logic, keeping it testable and reusable
- Award data in `award-details.ts` extends the existing Homepage `awards.ts` data with full descriptions, counts, and prize values
- The KudosBanner from Homepage can likely be reused directly — same design in both pages per the Figma frame
- Consider extracting Header into a shared layout (`src/app/layout.tsx` or a route group layout) in a future refactor to avoid repeating it per page
- SVN-Gotham is a premium Vietnamese font — for MVP, use Montserrat bold and document the font substitution
