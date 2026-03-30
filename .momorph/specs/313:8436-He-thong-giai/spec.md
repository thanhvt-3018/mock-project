# Feature Specification: Hệ thống giải thưởng (Awards Information)

**Frame ID**: `313:8436`
**Frame Name**: `Hệ thống giải`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-10
**Status**: Draft

---

## Overview

The Awards Information page (`/awards-information`) is a long-scrolling detail page that presents the complete SAA 2025 award system. It features a hero keyvisual banner, a page title, a sticky left sidebar navigation menu linking to 6 award categories, detailed info blocks for each award (image, title, description, number of awards, prize value), and a Sun* Kudos promotional section. The page shares the site Header and Footer with the Homepage.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Browse Award Details (Priority: P1)

A visitor navigates to the Awards Information page to learn about all 6 award categories, their descriptions, number of awards, and prize values.

**Why this priority**: Core purpose of the page — without award details, the page has no value.

**Independent Test**: Navigate to `/awards-information` → see keyvisual banner → see "Hệ thống giải thưởng SAA 2025" title → scroll through 6 award blocks, each showing image, title, description, award count, and prize value.

**Acceptance Scenarios**:

1. **Given** a visitor is on the Awards Information page, **When** the page loads, **Then** 6 award detail blocks are visible (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP), each displaying:
   - Award image (336×336px golden ring frame)
   - Award title
   - Description paragraph
   - Number of awards with unit type (Cá nhân/Đơn vị/Tập thể)
   - Prize value in VNĐ format
2. **Given** a visitor is viewing an award block, **When** they read the prize info, **Then** the values match the award data:
   - Top Talent: 10 awards (Đơn vị), 7.000.000 VNĐ each
   - Top Project: 02 awards (Tập thể), 15.000.000 VNĐ each
   - Top Project Leader: 03 awards (Cá nhân), 7.000.000 VNĐ each
   - Best Manager: 01 award (Cá nhân), 10.000.000 VNĐ
   - Signature 2025 - Creator: 01 award, 5.000.000 VNĐ (cá nhân) / 8.000.000 VNĐ (tập thể)
   - MVP: 01 award (Cá nhân), 15.000.000 VNĐ

---

### User Story 2 — Navigate Between Award Categories via Sidebar (Priority: P1)

A visitor uses the left sidebar menu to quickly jump to a specific award category without scrolling the entire page.

**Why this priority**: Essential navigation — the page is very long (~6400px) and sidebar navigation is the primary UX pattern.

**Independent Test**: Load page → see sidebar with 6 menu items → click "Best Manager" → page scrolls to the Best Manager section → sidebar item shows active state (gold text + bottom border).

**Acceptance Scenarios**:

1. **Given** a visitor is on the Awards Information page, **When** they view the left sidebar, **Then** 6 navigation items are listed: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP.
2. **Given** the sidebar is visible, **When** the visitor clicks a menu item (e.g., "Top Project"), **Then** the page scrolls smoothly to the corresponding award detail block.
3. **Given** a menu item is clicked, **When** the section is in view, **Then** the clicked item shows active state (gold text `#FFEA9E` + bottom border) and other items show normal state (white text).
4. **Given** the visitor scrolls manually, **When** an award section enters the viewport, **Then** the corresponding sidebar item automatically becomes active.

---

### User Story 3 — View Keyvisual and Page Title (Priority: P2)

A visitor sees the ROOT FURTHER keyvisual banner and the "Hệ thống giải thưởng SAA 2025" page title upon landing.

**Why this priority**: Branding and context-setting, but not core functionality.

**Independent Test**: Navigate to `/awards-information` → see hero banner with ROOT FURTHER artwork → see "Sun* Annual Awards 2025" subtitle and "Hệ thống giải thưởng SAA 2025" main title.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to `/awards-information`, **When** the page loads, **Then** a keyvisual banner (full-width, ~547px height) with the ROOT FURTHER artwork is displayed.
2. **Given** the page has loaded, **When** the visitor views the title section, **Then** "Sun* Annual Awards 2025" appears as a subtitle and "Hệ thống giải thưởng SAA 2025" appears as the main heading in gold.

---

### User Story 4 — Navigate to Sun* Kudos (Priority: P2)

A visitor can discover the Sun* Kudos program and navigate to its dedicated page.

**Why this priority**: Cross-promotion to another feature; not core to Awards Information.

**Independent Test**: Scroll to bottom of awards content → see Sun* Kudos banner with description and "Chi tiết" button → click button → navigate to `/kudos`.

**Acceptance Scenarios**:

1. **Given** a visitor scrolls past all award blocks, **When** they see the Sun* Kudos section, **Then** it displays "Phong trào ghi nhận" label, "Sun* Kudos" title, description text, Kudos logo, and a "Chi tiết" CTA button.
2. **Given** the Kudos section is visible, **When** the visitor clicks "Chi tiết", **Then** they are navigated to the Sun* Kudos page (`/kudos`).

---

### User Story 5 — Navigate via Header and Footer (Priority: P3)

A visitor uses the shared site header and footer to navigate to other pages.

**Why this priority**: Shared components already implemented on Homepage; reuse only.

**Independent Test**: Load page → header shows "Awards Information" as active nav item → footer links work.

**Acceptance Scenarios**:

1. **Given** the visitor is on `/awards-information`, **When** they view the header, **Then** "Awards Information" nav link has active state (gold text + bottom border).
2. **Given** the footer is visible, **When** the visitor clicks a footer link, **Then** they navigate to the correct page.

---

### User Story 6 — Deep Link to Specific Award (Priority: P2)

A visitor arrives via a deep link (e.g., from homepage card `/awards-information#top-talent`) and is taken directly to that award section.

**Why this priority**: Enables seamless navigation from Homepage award cards.

**Independent Test**: Navigate to `/awards-information#best-manager` → page scrolls to Best Manager section → sidebar shows Best Manager as active.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to `/awards-information#top-project`, **When** the page loads, **Then** it automatically scrolls to the Top Project section and the sidebar highlights "Top Project".

---

### Edge Cases

- What happens when the URL hash doesn't match any award slug? → Default to showing the page from the top.
- How does the sidebar behave on mobile? → Sidebar is hidden on mobile; content stacks vertically.
- What happens with very long descriptions? → Text flows naturally; no truncation on this page (unlike homepage cards).

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Keyvisual Banner | Full-width hero banner (1440×547px) with ROOT FURTHER artwork and gradient overlay | Static, decorative |
| Page Title Section | "Sun* Annual Awards 2025" subtitle + "Hệ thống giải thưởng SAA 2025" heading | Static |
| Sidebar Menu | Left-aligned vertical navigation with 6 award category links | Click to scroll, active state tracking |
| Award Detail Block (×6) | Image (336×336), title, description, award count, prize value | Static info display |
| Sun* Kudos Banner | Promotional section with logo, description, CTA button | Click "Chi tiết" → navigate to /kudos |
| Header | Shared site header (reuse from Homepage) | "Awards Information" = active state |
| Footer | Shared site footer (reuse from Homepage) | Standard navigation |

### Navigation Flow

- From: Homepage (`/`) → Click award card or "ABOUT AWARDS" CTA
- To: This page (`/awards-information`)
- Internal: Sidebar menu items scroll to corresponding sections
- Outbound: "Chi tiết" button → `/kudos`
- Deep links: `#top-talent`, `#top-project`, `#top-project-leader`, `#best-manager`, `#signature-2025-creator`, `#mvp`

### Visual Requirements

- Responsive breakpoints: mobile (<768px), tablet (768-1023px), desktop (≥1024px)
- Sidebar hidden on mobile, visible on tablet/desktop
- Award blocks: 2-column layout (image + content) on desktop, stacked on mobile
- Dark theme consistent with Homepage (#00101A background, #FFEA9E gold accents)
- Accessibility: WCAG AA compliance, keyboard navigation for sidebar, proper heading hierarchy

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Page MUST display 6 award category detail blocks with image, title, description, award count (with unit type), and prize value
- **FR-002**: Sidebar navigation MUST list all 6 categories and scroll to the corresponding section on click
- **FR-003**: Active sidebar item MUST be visually distinguished (gold text + bottom border)
- **FR-004**: Sidebar active state MUST update automatically when scrolling (Intersection Observer)
- **FR-005**: Page MUST support deep linking via URL hash (e.g., `#top-talent`)
- **FR-006**: Keyvisual banner MUST display with gradient overlay (bottom-to-top fade to #00101A)
- **FR-007**: Page title section MUST show "Sun* Annual Awards 2025" subtitle and "Hệ thống giải thưởng SAA 2025" heading
- **FR-008**: Sun* Kudos section MUST display with "Chi tiết" CTA linking to `/kudos`
- **FR-009**: Header MUST show "Awards Information" as active navigation item
- **FR-010**: All award data MUST be hardcoded (static data, no API)
- **FR-011**: Signature 2025 - Creator MUST display two prize tiers: individual (5.000.000 VNĐ) and team (8.000.000 VNĐ)

### Technical Requirements

- **TR-001**: Page MUST use Server Components by default; only sidebar scroll tracking needs `"use client"`
- **TR-002**: Keyvisual image MUST use `priority` loading; award images MUST use lazy loading
- **TR-003**: Smooth scroll behavior for sidebar navigation (CSS `scroll-behavior: smooth` or JS)
- **TR-004**: Intersection Observer for scroll-based active state tracking
- **TR-005**: Reuse existing Header and Footer components from Homepage
- **TR-006**: All images MUST have meaningful alt text

### Key Entities *(static data)*

- **AwardDetail**: Extended award info — id, slug, title, description (full text), imageUrl, awardCount, awardUnit (Cá nhân/Đơn vị/Tập thể), prizeValues (array of {label, amount})
- **SidebarItem**: Navigation item — label, slug (matches AwardDetail slug), href (anchor link)

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| None | — | All data is hardcoded | N/A |

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 6 award categories render with complete information (image, title, description, count, value)
- **SC-002**: Sidebar navigation correctly scrolls to and highlights the active section
- **SC-003**: Deep links from Homepage award cards land on the correct section
- **SC-004**: Page is fully responsive across mobile, tablet, and desktop
- **SC-005**: All tests pass (unit tests for components, integration test for scroll behavior)

---

## Out of Scope

- Award nomination/voting functionality (future feature)
- Dynamic award data from API/database (currently all hardcoded)
- Language switching (deferred — requires i18n infrastructure)
- Animated transitions between award sections
- Print-friendly layout

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [x] Homepage SAA implemented (shared Header, Footer, icon components)
- [x] Award images downloaded (`public/assets/homepage/award-*.png`)
- [ ] Award detail static data file (to be created: `src/data/award-details.ts`)

---

## Notes

- The page reuses the same Header and Footer from the Homepage — import directly
- Award images use the same golden ring frame as Homepage cards
- The sidebar should be sticky (CSS `position: sticky`) within the awards section
- Sidebar is hidden on mobile — consider a mobile-friendly alternative (e.g., anchor links at top)
- The Signature 2025 - Creator award is unique: it has two prize tiers (individual + team)
- All Vietnamese text is hardcoded; i18n is out of scope
