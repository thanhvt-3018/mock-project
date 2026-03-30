# Feature Specification: Open Secret Box - Chưa Mở

**Frame ID**: `1466:7676`
**Frame Name**: `Open secret box- chưa mở`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-10
**Status**: Draft

---

## Overview

The "Open Secret Box" modal is a gamification feature within the Sun* Kudos system. When a Sunner clicks "Mở Secret Box" from the Kudos stats sidebar, this modal appears showing an unopened gift box that the user can click to reveal a random badge/prize. The modal displays the remaining count of unopened Secret Boxes and provides a visual, interactive gift-opening experience.

**Target Users**: All authenticated Sun* employees (Sunners) who have earned Secret Boxes through Kudos participation.
**Business Context**: Part of the Sun* Annual Awards 2025 gamification — Secret Boxes reward engagement and drive participation in the Kudos system.

---

## User Scenarios & Testing

### User Story 1 — View Unopened Secret Box Modal (Priority: P1) 🎯 MVP

A logged-in Sunner clicks "Mở Secret Box" on the Kudos page sidebar and sees a modal with their unopened gift box and remaining count.

**Why this priority**: The modal display is the core UI — without it, the Secret Box feature has no interface.

**Independent Test**: Click "Mở Secret Box" button → modal appears → see "KHÁM PHÁ SECRET BOX CỦA BẠN" title → see gift box image → see "Secretbox chưa mở 05" count → see close (×) button.

**Acceptance Scenarios**:

1. **Given** an authenticated user with unopened Secret Boxes, **When** they click "Mở Secret Box", **Then** the modal appears with the title "KHÁM PHÁ SECRET BOX CỦA BẠN", the gift box image, instruction text "Click vào box để mở", and the remaining count (e.g., "Secretbox chưa mở 05").
2. **Given** the modal is open, **When** the user clicks the × (close) button, **Then** the modal closes and returns to the Kudos page.
3. **Given** the modal is open, **When** the user clicks outside the modal (overlay), **Then** the modal closes.

---

### User Story 2 — Open a Secret Box (Priority: P1)

A Sunner clicks on the gift box image to open it and receive a random badge.

**Why this priority**: Opening the box is the primary interaction — it's the reason the modal exists.

**Independent Test**: See gift box → click on it → box opens → receive one random badge → remaining count decrements by 1.

**Acceptance Scenarios**:

1. **Given** the modal is showing an unopened box and remaining count > 0, **When** the user clicks on the gift box image, **Then** the system randomly assigns one badge and transitions to the "opened" state (separate frame).
2. **Given** the box is clicked, **When** the API responds, **Then** the remaining Secret Box count decrements by 1.
3. **Given** the box is clicked, **When** the API call is in progress, **Then** a loading state is shown and the box is not clickable again.

---

### User Story 3 — No Secret Boxes Remaining (Priority: P2)

A Sunner has 0 remaining Secret Boxes and the modal reflects this state.

**Why this priority**: Edge case handling — prevents user confusion when no boxes are available.

**Independent Test**: Open modal with 0 remaining → instruction text is hidden → box click is disabled → count shows "00".

**Acceptance Scenarios**:

1. **Given** the user has 0 unopened Secret Boxes, **When** the modal opens, **Then** the "Click vào box để mở" instruction text is hidden and the box image click is disabled.
2. **Given** 0 remaining boxes, **When** the user attempts to click the box image, **Then** nothing happens (no API call, no animation).

---

### Edge Cases

- What happens when the API call to open a box fails? → Show error toast, do not decrement count, re-enable box click.
- What happens when the user rapidly clicks the box? → Debounce clicks; only process one open request at a time.
- What happens when the user's session expires during the modal? → Redirect to login on API 401.

---

## UI/UX Requirements

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Modal Overlay | Dark semi-transparent backdrop covering page | Click to close modal |
| Modal Container | Centered card (≈652×823px), dark background (#00101A), rounded corners | None |
| Title | "KHÁM PHÁ SECRET BOX CỦA BẠN" in gold, centered | None (display only) |
| Close Button (×) | Top-right corner of title bar, 19×19px | Click to close modal |
| Divider (top) | 1px horizontal line, #2E3940 | None |
| Instruction Text | "Click vào box để mở", white, centered | Hidden when count = 0 |
| Gift Box Image | ~557×557px, main visual (unopened gift box on pedestal) | Click to open box |
| Gift Box Effect | Sparkle/glow effect overlay on box image | Decorative |
| Divider (bottom) | 1px horizontal line, #2E3940 | None |
| Remaining Count | "Secretbox chưa mở" label + number (e.g., "05") in gold | None (display, updated dynamically) |

### Navigation Flow

- **From**: Kudos page (`/kudos`) → "Mở Secret Box 🎁" button in Stats Sidebar
- **To**: On box click → "Open Secret Box - Đã mở" modal (separate frame showing prize result)
- **Close**: × button or overlay click → back to Kudos page
- **Triggers**: "Mở Secret Box" button click opens modal; box image click triggers open API

### Visual Requirements

- Modal centered on screen with dark overlay backdrop
- Smooth fade-in animation on open (200ms ease-out)
- Gift box should have hover effect (subtle scale or glow)
- Responsive: modal should scale down on smaller screens, maintaining aspect ratio
- Accessibility: focus trap within modal, Escape key to close, aria-label on close button

---

## Requirements

### Functional Requirements

- **FR-001**: System MUST display a modal with title, gift box image, instruction text, and remaining count when triggered.
- **FR-002**: System MUST close the modal when the × button is clicked or overlay is clicked or Escape key is pressed.
- **FR-003**: Users MUST be able to click the gift box to trigger the open Secret Box API call.
- **FR-004**: System MUST randomly assign one badge per box open with the following distribution: Stay Gold (30%), Flow to Horizon (25%), Touch of Light (20%), Beyond the Boundary (10%), Revival (10%), Root Further (5%).
- **FR-005**: System MUST decrement the remaining count after a successful box open.
- **FR-006**: System MUST hide the instruction text and disable box click when remaining count is 0.
- **FR-007**: System MUST prevent multiple simultaneous open requests (debounce/disable during API call).

### Technical Requirements

- **TR-001**: Modal MUST render as a portal (outside main DOM tree) for proper z-index stacking.
- **TR-002**: Modal MUST trap focus within itself for accessibility.
- **TR-003**: API call to open box MUST be authenticated (Supabase Auth).
- **TR-004**: Box opening MUST use optimistic UI with rollback on failure.

### Key Entities

- **SecretBox**: id, user_id, is_opened, badge_type (nullable), opened_at (nullable), created_at
- **Badge**: type (enum: "stay_gold" | "flow_to_horizon" | "beyond_the_boundary" | "root_further" | "touch_of_light" | "revival"), name, image_url

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| /api/secret-boxes | GET | Fetch user's Secret Box count (opened/remaining) | New |
| /api/secret-boxes/:id/open | POST | Open a Secret Box and receive a random badge | New |

**POST /api/secret-boxes/:id/open Response (predicted)**:
```json
{
  "id": "sb-123",
  "badge": {
    "type": "stay_gold",
    "name": "Stay Gold",
    "imageUrl": "/assets/badges/stay-gold.png"
  },
  "remainingCount": 4
}
```

---

## Success Criteria

### Measurable Outcomes

- **SC-001**: Modal opens within 200ms of button click.
- **SC-002**: Box open API completes within 2 seconds.
- **SC-003**: All interactive elements are keyboard-accessible.
- **SC-004**: Modal passes WCAG AA contrast requirements.

---

## Out of Scope

- Badge collection/gallery view (separate feature)
- Secret Box earning mechanics (handled by Kudos system)
- "Opened" state modal (separate frame: `Open secret box - đã mở`)
- Secret Box opening animation (sparkle/confetti — could be added as enhancement)
- Push notifications for new Secret Boxes earned

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [x] Kudos page implemented (`src/app/kudos/page.tsx`) — "Mở Secret Box" button exists in StatsCard
- [ ] API specifications available — predicted endpoints above
- [ ] Database schema for SecretBox and Badge tables

---

## Notes

- The badge distribution probabilities (30/25/20/10/10/5) are defined in design item C spec. This logic should live server-side, not client-side.
- The modal is a dialog overlay, not a separate page route. It should be rendered via React portal.
- The gift box image and sparkle effect are separate media assets that need to be downloaded from Figma.
- The remaining count format uses zero-padded 2-digit display (e.g., "05", "00").
- This frame represents the "chưa mở" (unopened) state only. The "đã mở" (opened/result) state is a separate frame.
