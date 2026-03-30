# Feature Specification: Homepage SAA

**Frame ID**: `2167:9026`
**Frame Name**: `Homepage SAA`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-10
**Status**: Draft

---

## Overview

The Homepage SAA is the landing page for the Sun* Annual Awards 2025 event website themed "ROOT FURTHER". It introduces the awards ceremony with a hero banner featuring a countdown timer, provides an overview of 6 award categories displayed in a card grid, promotes the Sun* Kudos recognition program, and includes site-wide navigation via header and footer.

The page serves as the primary entry point for Sun* employees to learn about the awards, navigate to detailed information about each category, and access the Kudos feature.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Homepage and Countdown (Priority: P1)

A Sun* employee visits the homepage to check the event countdown and understand the awards theme "ROOT FURTHER".

**Why this priority**: This is the core landing experience — the first thing every user sees. It conveys the event theme and time urgency.

**Independent Test**: Open homepage → see hero with "ROOT FURTHER" branding → countdown displays remaining days/hours/minutes → event info (date, venue) is visible.

**Acceptance Scenarios**:

1. **Given** the page loads, **When** the user views the hero section, **Then** the "ROOT FURTHER" logo, countdown timer, event date/venue, and CTA buttons are visible.
2. **Given** the event is in the future, **When** the countdown ticks, **Then** days/hours/minutes update in real-time (per minute).
3. **Given** the event time has passed, **When** the countdown reaches zero, **Then** all values show "00" and the "Coming soon" label is hidden.
4. **Given** the page loads, **When** the user scrolls down, **Then** the header remains fixed with a semi-transparent backdrop.

---

### User Story 2 - Browse Award Categories (Priority: P1)

A Sun* employee browses the 6 award categories to understand each one and navigate to detailed information.

**Why this priority**: The awards section is the primary content of the site — users need to discover and explore categories.

**Independent Test**: Scroll to "Hệ thống giải thưởng" section → see 6 award cards in 3×2 grid → each card shows image, title, description, "Chi tiết" link → clicking a card navigates to Awards Information page with the correct hash anchor.

**Acceptance Scenarios**:

1. **Given** the awards section is visible, **When** the user sees the grid, **Then** all 6 categories are displayed: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP.
2. **Given** a card is displayed, **When** the user hovers over it, **Then** the card shows a subtle elevation/glow effect.
3. **Given** a card is displayed, **When** the user clicks the image, title, or "Chi tiết" link, **Then** the browser navigates to the Awards Information page with a hash anchor (`#slug-of-category`) that auto-scrolls to the relevant section.
4. **Given** a card description is too long, **When** it exceeds 2 lines, **Then** it is truncated with ellipsis.

---

### User Story 3 - Navigate via Header (Priority: P1)

A user uses the header navigation to switch between main pages (About SAA, Awards Information, Sun* Kudos).

**Why this priority**: Global navigation is essential for the multi-page site structure.

**Independent Test**: Load any page → header is fixed at top → click "Awards Information" → navigate to that page → the clicked item shows selected state.

**Acceptance Scenarios**:

1. **Given** the header is visible, **When** the user views it, **Then** the logo, nav links (About SAA 2025, Awards Information, Sun* Kudos), notification icon, language selector, and profile icon are present.
2. **Given** the current page is "About SAA 2025", **When** the user views the nav, **Then** "About SAA 2025" has the selected state (gold text, bottom border, glow).
3. **Given** a nav link is hovered, **When** the user hovers, **Then** it shows a highlight background.
4. **Given** the user is on the selected page, **When** they click the selected nav item, **Then** the page scrolls to the top.
5. **Given** the notification bell shows a badge, **When** the user clicks it, **Then** a notification panel opens.

---

### User Story 4 - Explore Sun* Kudos (Priority: P2)

A user discovers the Sun* Kudos recognition program from the homepage banner and navigates to learn more.

**Why this priority**: Kudos is a secondary feature promoted on the homepage but not the primary focus.

**Independent Test**: Scroll to Kudos banner → see title, description, and CTA → click "Chi tiết" → navigate to Sun* Kudos page.

**Acceptance Scenarios**:

1. **Given** the Kudos section is visible, **When** the user views it, **Then** the banner shows "Phong trào ghi nhận", "Sun* Kudos" title, a description, and a "Chi tiết" button.
2. **Given** the "Chi tiết" button is visible, **When** the user clicks it, **Then** the browser navigates to the Sun* Kudos page/tab.

---

### User Story 5 - Use Widget Quick Actions (Priority: P3)

A user uses the floating widget button for quick actions from any scroll position.

**Why this priority**: This is a convenience/shortcut feature, not core functionality.

**Independent Test**: Scroll anywhere on page → widget button visible at bottom-right → click opens action menu.

**Acceptance Scenarios**:

1. **Given** the user is on the page, **When** they scroll, **Then** the widget button (pill shape, gold, with pencil/SAA icons) remains fixed at bottom-right.
2. **Given** the widget button is visible, **When** the user clicks it, **Then** a menu of quick action options opens.

---

### User Story 6 - Navigate via Footer (Priority: P3)

A user uses footer links for navigation and sees copyright information.

**Why this priority**: Footer is a standard navigation complement, low urgency.

**Independent Test**: Scroll to bottom → footer has logo, nav links (same as header + "Tiêu chuẩn chung"), copyright text.

**Acceptance Scenarios**:

1. **Given** the footer is visible, **When** the user views it, **Then** the logo, links (About SAA 2025, Awards Information, Sun* Kudos, Tiêu chuẩn chung), and "Bản quyền thuộc về Sun* © 2025" are present.
2. **Given** a footer link is clicked, **When** the user clicks "Awards Information", **Then** the browser navigates to the Awards Information page.

---

### User Story 7 - Switch Language (Priority: P3)

A user switches the site language between Vietnamese and English.

**Why this priority**: Internationalization is a secondary feature.

**Independent Test**: Click language selector "VN" → dropdown shows VN/EN → select EN → page content switches to English.

**Acceptance Scenarios**:

1. **Given** the language selector shows "VN", **When** the user clicks it, **Then** a dropdown with VN and EN options appears.
2. **Given** the dropdown is open, **When** the user selects "EN", **Then** the page content switches to English.

---

### Edge Cases

- What happens when the countdown target date is not configured? → Show "00" for all units.
- What happens when a user is not authenticated? → Header profile icon may show login prompt instead of dropdown.
- What happens on very slow connections? → Hero background image should use progressive loading or placeholder.
- What happens when award data fails to load? → Show graceful fallback (empty state or cached data).

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Header (A1) | Fixed navigation bar with logo, nav links, notification, language, profile | Click nav → navigate; hover → highlight; click profile → dropdown |
| Hero/Keyvisual (B) | Full-width banner with ROOT FURTHER logo, countdown, event info, CTAs | Countdown auto-updates; click CTAs → navigate |
| Content Block (B4) | Article describing the ROOT FURTHER theme | Static display, scroll |
| Awards Section (C) | Section header + 6 award cards in 3×2 grid | Click card → navigate to Awards Info with hash; hover → elevation |
| Kudos Banner (D) | Promotional card for Sun* Kudos program | Click "Chi tiết" → navigate to Kudos page |
| Footer (7) | Navigation links and copyright | Click links → navigate |
| Widget Button (6) | Floating action button, fixed position | Click → open action menu |

### Navigation Flow

- From: Direct URL / Login redirect
- To: Awards Information (via nav/cards), Sun* Kudos (via nav/banner), Profile dropdown
- Triggers: Click on nav links, award cards, CTA buttons, footer links

### Visual Requirements

- Responsive breakpoints: Mobile (<768px), Tablet (768-1023px), Desktop (≥1024px)
- Animations: Countdown number transitions, card hover elevation, smooth scroll to sections
- Accessibility: WCAG AA, keyboard navigation for all interactive elements, proper heading hierarchy
- **See design-style.md for complete visual specifications**

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a real-time countdown timer (days, hours, minutes) counting down to a configurable event datetime (ISO-8601 via env variable)
- **FR-002**: System MUST hide the "Coming soon" label when the countdown reaches zero and display "00" for all countdown units
- **FR-003**: System MUST display 6 award category cards (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP) in a 3-column grid on desktop, 2-column on mobile/tablet
- **FR-004**: Users MUST be able to click award cards (image, title, or "Chi tiết") to navigate to Awards Information page with a hash anchor for auto-scroll
- **FR-005**: System MUST display a fixed header with navigation links that reflect the current page with a selected state
- **FR-006**: System MUST provide CTA buttons ("ABOUT AWARDS", "ABOUT KUDOS") that navigate to their respective pages
- **FR-007**: System MUST display a Sun* Kudos promotional banner with a "Chi tiết" CTA navigating to the Kudos page
- **FR-008**: System MUST display a footer with navigation links and copyright text
- **FR-009**: System MUST render a floating widget button at the bottom-right corner that opens a quick action menu on click
- **FR-010**: System MUST support language switching between Vietnamese (VN) and English (EN)
- **FR-011**: System MUST display a notification bell icon with a badge dot when unread notifications exist
- **FR-012**: System MUST display a user profile icon that opens an account menu (Profile, Sign out, Admin Dashboard for admin role)
- **FR-013**: Award card descriptions MUST be truncated at 2 lines with ellipsis when text overflows

### Technical Requirements

- **TR-001**: Countdown timer MUST update every 60 seconds (minute-level precision) without full page re-render
- **TR-002**: Page MUST achieve Largest Contentful Paint (LCP) under 2.5s — hero image should use `priority` loading and `next/image` optimization
- **TR-003**: All navigation MUST use Next.js `<Link>` for client-side routing
- **TR-004**: Event datetime MUST be configurable via `NEXT_PUBLIC_EVENT_DATETIME` environment variable
- **TR-005**: All images (logos, award graphics, backgrounds) MUST use Next.js `<Image>` component with proper `width`, `height`, and `alt` attributes
- **TR-006**: Header MUST use `position: fixed` with `backdrop-filter: blur()` for glassmorphism effect

### Key Entities

- **AwardCategory**: { id, slug, title, description, imageUrl } — Represents each of the 6 award categories
- **EventConfig**: { eventDatetime, venue, livestreamNote } — Event metadata for hero section
- **NavItem**: { label, href, isActive } — Navigation link model

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| N/A (Static) | - | Homepage content is static/hardcoded | Exists |
| /api/notifications | GET | Fetch unread notification count for badge | Predicted |
| /api/user/profile | GET | Fetch user info for profile dropdown | Predicted |

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 6 award cards render correctly and navigate to correct hash anchors
- **SC-002**: Countdown timer displays accurate time remaining and updates in real-time
- **SC-003**: Page passes Lighthouse performance audit with score ≥ 90
- **SC-004**: All interactive elements are keyboard-accessible and pass WCAG AA contrast requirements
- **SC-005**: Page renders correctly on mobile (320px), tablet (768px), and desktop (1440px+)

---

## Out of Scope

- Notification panel content and functionality (only badge indicator is in scope)
- User authentication flow (profile icon just opens a dropdown)
- Widget button action menu content (only the trigger button is in scope)
- Award detail page content (only navigation to it is in scope)
- Admin dashboard link logic
- Backend API implementation

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] Screen flow documented (`.momorph/SCREENFLOW.md`)
- [ ] Award category data source defined
- [ ] Event datetime environment variable configured

---

## Notes

- The page is heavily visual with a dark theme (#00101A) and gold (#FFEA9E) accents
- All text uses Montserrat font family (with Vietnamese subset)
- The "ROOT FURTHER" branding appears as an image/SVG, not text
- Award card images have a distinctive golden ring glow effect
- The countdown timer precision is minute-level (not seconds), reducing re-render frequency
- Footer includes an extra "Tiêu chuẩn chung" link not present in the header
- The widget button design uses a "/" separator between pencil and SAA icons
