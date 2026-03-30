# Feature Specification: Sun* Kudos - Live Board

**Frame ID**: `2940:13431`
**Frame Name**: `Sun* Kudos - Live board`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-10
**Status**: Draft

---

## Overview

The Sun* Kudos Live Board is the main appreciation/recognition page of the SAA 2025 platform. It enables Sun* employees ("Sunners") to send, browse, and interact with kudos (appreciation messages) to each other. The page features three major sections: a Highlight Kudos carousel (top-liked posts), a Spotlight Board (interactive name visualization), and an All Kudos feed with a stats sidebar. The page is data-driven, requiring API integration for kudos data, user stats, and real-time interactions (hearts, filters).

**Target Users**: All Sun* employees (authenticated)
**Business Context**: Part of the Sun* Annual Awards 2025 event platform — fostering a culture of recognition and gratitude within the organization.

---

## User Scenarios & Testing

### User Story 1 — Browse All Kudos Feed (Priority: P1) 🎯 MVP

A logged-in Sunner visits the Kudos page to see all appreciation messages posted by colleagues. They scroll through the feed, read messages, view attached images/videos, and see hashtags and heart counts.

**Why this priority**: The kudos feed is the core content of the page — without it, the page has no purpose. This is the minimum viable experience.

**Independent Test**: Navigate to `/kudos` → see "ALL KUDOS" heading → see list of Kudo posts → each post shows sender, receiver, timestamp, category, content, images, hashtags, heart count, and copy link button.

**Acceptance Scenarios**:

1. **Given** an authenticated user on `/kudos`, **When** the page loads, **Then** the ALL KUDOS section displays a feed of Kudo posts sorted by most recent.
2. **Given** a Kudo post with images, **When** rendered, **Then** images appear as thumbnails in a horizontal gallery row.
3. **Given** a Kudo post with a video, **When** rendered, **Then** a video thumbnail with a play button overlay is shown.
4. **Given** a Kudo post with hashtags, **When** rendered, **Then** hashtags appear in gold (#FFEA9E), max 5 visible with "..." for overflow.
5. **Given** the feed has more posts than the viewport, **When** the user scrolls, **Then** additional posts load (pagination or infinite scroll).

---

### User Story 2 — View Personal Stats & Secret Box (Priority: P1)

A logged-in Sunner wants to see their personal Kudos statistics (received, sent, hearts) and manage their Secret Boxes.

**Why this priority**: Personal engagement metrics drive participation and the Secret Box gamification is a key engagement feature.

**Independent Test**: Navigate to `/kudos` → see right sidebar with stats → "Số Kudos bạn nhận được: 25" → "Mở Secret Box 🎁" button visible.

**Acceptance Scenarios**:

1. **Given** an authenticated user, **When** the page loads, **Then** the sidebar shows 5 stat rows with correct values from the API: Kudos received, Kudos sent, Hearts received, Secret Boxes opened, Secret Boxes remaining.
2. **Given** the user has unopened Secret Boxes, **When** they click "Mở Secret Box 🎁", **Then** the secret box opening flow is triggered.
3. **Given** the sidebar, **When** scrolling the feed, **Then** the sidebar remains sticky (visible at top: 100px).

---

### User Story 3 — View Highlight Kudos Carousel (Priority: P2)

A Sunner wants to see the most popular/highlighted kudos — posts with the most hearts during the event.

**Why this priority**: Highlight section surfaces top content and drives engagement but is not required for basic browsing.

**Independent Test**: Navigate to `/kudos` → see "HIGHLIGHT KUDOS" heading → carousel of 5 cards → navigate with arrows → pagination shows "2/5".

**Acceptance Scenarios**:

1. **Given** the page loads, **When** the Highlight section renders, **Then** a carousel with up to 5 highlight Kudo cards is shown with prev/next arrows.
2. **Given** the carousel, **When** the user clicks the next arrow, **Then** the carousel scrolls to the next card with smooth animation.
3. **Given** filter buttons (Hashtag, Phòng ban), **When** the user clicks "Hashtag", **Then** a dropdown appears with hashtag options from the API.
4. **Given** a filter is applied, **When** selected, **Then** the highlight carousel updates to show only matching kudos.

---

### User Story 4 — Interact with Kudos (Heart & Copy Link) (Priority: P2)

A Sunner wants to express appreciation by hearting a kudos post and sharing it by copying the link.

**Why this priority**: Interactions (hearts) are the main engagement driver and directly affect which posts appear in Highlights.

**Independent Test**: See a Kudo post → click heart icon → heart count increments → heart turns red → click "Copy Link" → link copied to clipboard.

**Acceptance Scenarios**:

1. **Given** a Kudo post the user hasn't liked, **When** they click the heart, **Then** the heart icon turns red (#D4271D), count increments by 1, and the API is called.
2. **Given** a Kudo post the user already liked, **When** they click the heart again, **Then** the heart reverts to gray, count decrements, and the API is called.
3. **Given** a Kudo post, **When** the user clicks "Copy Link", **Then** the post URL is copied to clipboard and a toast/confirmation appears.

---

### User Story 5 — View Spotlight Board (Priority: P2)

A Sunner wants to see a visual overview of all kudos recipients in a word cloud / network visualization.

**Why this priority**: The Spotlight Board is a unique visual feature that adds engagement value but is complex to implement.

**Independent Test**: Navigate to `/kudos` → see "SPOTLIGHT BOARD" heading → interactive board with "388 KUDOS" counter → names scattered → search bar functional.

**Acceptance Scenarios**:

1. **Given** the page loads, **When** the Spotlight section renders, **Then** a board showing the total kudos count and a name word cloud is displayed.
2. **Given** the board, **When** the user hovers over a name, **Then** additional details appear (e.g., department, kudos count).
3. **Given** the search bar on the board, **When** the user types a name, **Then** the matching name is highlighted on the board.
4. **Given** pan/zoom controls, **When** the user interacts, **Then** the board view zooms/pans accordingly.

---

### User Story 6 — Send a Kudos (Priority: P3)

A Sunner wants to send a kudos (appreciation message) to a colleague.

**Why this priority**: While sending is crucial for the ecosystem, the input bar opens a separate dialog/flow that may be its own frame.

**Independent Test**: Click the "Hôm nay, bạn muốn gửi lời cảm ơn..." input bar → compose dialog opens.

**Acceptance Scenarios**:

1. **Given** the KV banner area, **When** the user clicks the kudos input bar, **Then** a compose dialog/modal opens for creating a new kudos.
2. **Given** the input bar, **When** displayed, **Then** it shows a pencil icon and placeholder text in a gold-bordered pill shape.

---

### User Story 7 — View 10 Sunner Nhận Quà (Priority: P3)

A Sunner wants to see the most recent 10 employees who received gifts.

**Why this priority**: This is a sidebar widget that adds FOMO-driven engagement but is not core functionality.

**Independent Test**: See sidebar → "10 SUNNER NHẬN QUÀ MỚI NHẤT" title → 5+ Sunner items with avatar, name, and gift info.

**Acceptance Scenarios**:

1. **Given** the sidebar, **When** rendered, **Then** up to 10 Sunner items are shown with avatar (gold border), name, and gift description.

---

### Edge Cases

- What happens when the user has 0 kudos received/sent? → Show "0" for all stats.
- What happens when there are no highlight kudos? → Show empty state with message.
- What happens when the carousel has fewer than 5 items? → Show only available items, hide pagination if 1.
- What happens when images fail to load in gallery? → Show placeholder.
- What happens when the user is not authenticated? → Redirect to login page.
- What happens when the API is slow? → Show loading skeletons for feed, stats, and carousel.

---

## UI/UX Requirements

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| KudosHeroBanner | Hero section with KV image, title, KUDOS logo, input bar, search bar | Input bar click → opens compose dialog |
| HighlightKudos | Carousel section with filter buttons and 5 highlight cards | Arrow navigation, filter dropdowns |
| HighlightKudoCard | Individual carousel card with sender/receiver, content, actions | Heart click, Copy Link, Xem chi tiết |
| SpotlightBoard | Interactive name word cloud with total counter | Hover names, search, pan/zoom |
| AllKudosSection | Feed + sidebar layout container | Scroll, infinite load |
| KudoPost | Individual feed post with full content | Heart, Copy Link, image/video view |
| KudosStatsSidebar | Personal stats + Secret Box + 10 Sunner list | Sticky, "Mở Secret Box" click |
| SectionHeader | Reusable subtitle + divider + heading | None (display only) |
| HeartButton | Heart icon with count, toggle state | Click to like/unlike |
| FilterDropdown | Dropdown for Hashtag / Phòng ban selection | Click to open, select to filter |

### Navigation Flow

- From: Homepage (`/`) or Header nav
- To: `/kudos` page
- Internal: Input bar → compose dialog, "Mở Secret Box" → secret box flow, "Xem chi tiết" → kudos detail
- Footer navigation to other pages

### Visual Requirements

- See `design-style.md` for all visual specifications
- Responsive breakpoints: mobile (< 768px), tablet (768–1023px), desktop (≥ 1024px)
- Smooth carousel transitions (400ms ease-in-out)
- Optimistic UI updates for heart interactions
- Accessibility: keyboard navigation, aria-labels on all interactive elements

---

## Requirements

### Functional Requirements

- **FR-001**: System MUST display a paginated/infinite-scroll feed of Kudo posts sorted by most recent.
- **FR-002**: System MUST display a highlight carousel of top 5 most-liked kudos, filterable by hashtag and department.
- **FR-003**: System MUST display a Spotlight Board with a total kudos counter and interactive name visualization.
- **FR-004**: Users MUST be able to heart/unlike Kudo posts with optimistic UI updates.
- **FR-005**: Users MUST be able to copy a kudos link to clipboard.
- **FR-006**: System MUST display user-specific stats in the sidebar (kudos received/sent, hearts, Secret Boxes).
- **FR-007**: System MUST display the 10 most recent gift recipients in the sidebar.
- **FR-008**: Users MUST be able to trigger the kudos compose flow from the input bar.
- **FR-009**: System MUST support filtering highlight kudos by hashtag and department via dropdown menus.
- **FR-010**: System MUST display sender and receiver information (avatar, name, department) for each kudos.
- **FR-011**: System MUST display attached media (images as gallery, videos with play overlay) for each kudos.
- **FR-012**: System MUST display hashtags for each kudos, max 5 visible with truncation.

### Technical Requirements

- **TR-001**: Page MUST load initial content within 2s (LCP < 2.5s).
- **TR-002**: Heart interactions MUST use optimistic updates (instant UI feedback, background API call).
- **TR-003**: Carousel MUST support keyboard navigation (arrow keys).
- **TR-004**: Spotlight Board SHOULD use canvas or SVG for performant rendering of many names.
- **TR-005**: Kudos feed MUST support pagination with cursor-based API calls.
- **TR-006**: All API calls MUST be authenticated (Supabase Auth).
- **TR-007**: Stats data MUST be fetched per-user from authenticated endpoints.

### Key Entities

- **Kudos**: id, sender_id, receiver_id, content, category, hashtags[], media[], heart_count, created_at
- **User (Sunner)**: id, name, email, department, avatar_url, star_rating
- **Heart**: kudos_id, user_id, created_at
- **SecretBox**: id, user_id, is_opened, prize, created_at
- **Hashtag**: id, name
- **Department**: id, name

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| /api/kudos | GET | Fetch paginated kudos feed (cursor-based) | New |
| /api/kudos/highlights | GET | Fetch top 5 highlighted kudos (filterable) | New |
| /api/kudos/:id/heart | POST | Toggle heart on a kudos | New |
| /api/kudos/stats | GET | Fetch current user's personal stats | New |
| /api/kudos/spotlight | GET | Fetch spotlight data (name cloud, total count) | New |
| /api/secret-boxes | GET | Fetch user's secret box status | New |
| /api/secret-boxes/:id/open | POST | Open a secret box | New |
| /api/sunners/recent-gifts | GET | Fetch 10 most recent gift recipients | New |
| /api/hashtags | GET | Fetch all hashtags for filtering | New |
| /api/departments | GET | Fetch all departments for filtering | New |
| /api/users/search | GET | Search Sunner profiles (spotlight search) | New |

---

## Success Criteria

### Measurable Outcomes

- **SC-001**: Kudos feed loads within 2 seconds on desktop with 50+ posts.
- **SC-002**: Heart toggle reflects in UI within 100ms (optimistic update).
- **SC-003**: Carousel navigation is smooth (no jank) on mobile and desktop.
- **SC-004**: All interactive elements are keyboard-accessible.
- **SC-005**: Page passes WCAG AA color contrast requirements.

---

## Out of Scope

- Kudos compose dialog/modal (separate frame/flow)
- Secret Box opening animation/flow (separate frame)
- User profile page (linked from avatar clicks)
- Real-time WebSocket updates for new kudos (future enhancement)
- Admin moderation features
- Notification system for new kudos received

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/contexts/api-docs.yaml`) — predicted endpoints above
- [ ] Database design completed — entities listed above
- [ ] Screen flow documented (`.momorph/SCREENFLOW.md`)

---

## Notes

- The Spotlight Board is the most complex component — may require a dedicated visualization library (e.g., D3.js, react-force-graph) or custom canvas rendering.
- The KV Banner reuses the same hero background pattern as other pages but with different overlay content.
- Hashtag and department filter dropdowns share the same UI pattern — consider a reusable `FilterDropdown` component.
- The "Mở Secret Box" button is a gamification feature — the opening flow is out of scope for this page spec but the button must link/trigger correctly.
- All data is user-scoped (stats show current user's data) — requires authenticated API calls.
- Video media may need a lightweight video player or open in a modal/new tab.
- Consider skeleton loading states for all data-dependent sections.
