# Feature Specification: View Kudo Detail

**Frame ID**: `520:18779`
**Frame Name**: `View Kudo`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-23
**Status**: Draft

---

## Overview

A full-screen detail view (modal/overlay) for viewing a single Kudo post. Displays the complete sender→receiver info, timestamp, title/badge, full message content (long-form text), attached images as a thumbnail gallery, hashtag chips, heart count with toggle, copy link action, and a close button. Opened by clicking "Xem chi tiết" on a KudoPost card or HighlightKudoCard.

---

## User Stories

### US1: View Kudo Detail Modal [P1]

**As a** Sunner browsing the Kudos feed
**I want to** click on a Kudo to see its full content
**So that** I can read the complete message, view all images, and interact with it

#### Acceptance Scenarios

**Scenario 1: Open detail from feed**
- Given: User is on the /kudos page viewing the feed
- When: User clicks "Xem chi tiết" on a KudoPost or HighlightKudoCard
- Then: A centered modal overlay appears showing the full Kudo detail
- And: The page background is dimmed with dark overlay

**Scenario 2: View sender and receiver info**
- Given: The detail modal is open
- When: User views the top section
- Then: Sender avatar + name + department code + badge (e.g., "Legend Hero") is shown on the left
- And: A send arrow icon separates sender and receiver
- And: Receiver avatar + name + department code + badge is shown on the right

**Scenario 3: View timestamp and title**
- Given: The detail modal is open
- When: User views below the sender/receiver section
- Then: Timestamp is displayed (format: "10:00 - 10/30/2025")
- And: Title/badge text is displayed in uppercase bold (e.g., "NGƯỜI HÙNG CỦA LÒNG EM")

**Scenario 4: Read full content**
- Given: The detail modal is open
- When: The Kudo has long content
- Then: The full text is displayed in a scrollable white content area
- And: Content is rendered as rich text (supporting bold, italic, links, etc.)

**Scenario 5: View image gallery**
- Given: The Kudo has attached images
- When: User views below the content area
- Then: Images are displayed as 80×80 thumbnails in a horizontal row
- And: Up to 5 images can be shown

**Scenario 6: View hashtags**
- Given: The Kudo has hashtags
- When: User views below the images
- Then: Hashtags are displayed as gold-colored text chips (e.g., "#Dedicated #Inspiring")

---

### US2: Interact with Kudo Detail [P1]

**As a** Sunner viewing a Kudo detail
**I want to** like it, copy its link, or close the modal
**So that** I can express appreciation, share it, or return to the feed

#### Acceptance Scenarios

**Scenario 1: Heart/Like toggle**
- Given: The detail modal is open
- When: User clicks the heart icon
- Then: Heart toggles filled/unfilled (red when liked)
- And: Heart count updates (optimistic UI)

**Scenario 2: Copy link**
- Given: The detail modal is open
- When: User clicks "Copy Link" button
- Then: The Kudo's URL is copied to clipboard
- And: Brief "Copied!" feedback appears

**Scenario 3: Close modal**
- Given: The detail modal is open
- When: User clicks "Đóng" button
- Then: The modal closes and user returns to the feed

**Scenario 4: Close via Escape key**
- Given: The detail modal is open
- When: User presses Escape key
- Then: The modal closes

**Scenario 5: Close via overlay click**
- Given: The detail modal is open
- When: User clicks the dark overlay background
- Then: The modal closes

---

## Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR1 | Display sender info: avatar (60×60 rounded-full), name, department code, category badge | P1 |
| FR2 | Display receiver info: same layout as sender, on the right side | P1 |
| FR3 | Send arrow icon between sender and receiver | P1 |
| FR4 | Display timestamp in "HH:mm - MM/DD/YYYY" format | P1 |
| FR5 | Display title/badge in uppercase bold centered | P1 |
| FR6 | Display full content in white rounded card area, scrollable for long text | P1 |
| FR7 | Display image thumbnails (80×80, rounded, horizontal row) below content | P1 |
| FR8 | Display hashtags as gold text below images | P1 |
| FR9 | Heart toggle with count (left side of action bar) | P1 |
| FR10 | "Copy Link" button with link icon (right side of action bar) | P1 |
| FR11 | "Đóng" (Close) text button (right side of action bar) | P1 |
| FR12 | Modal closes on Escape key, overlay click, or Đóng button | P1 |
| FR13 | Modal is centered, max-width card on dark overlay | P1 |

## Technical Requirements

| ID | Requirement |
|----|-------------|
| TR1 | "use client" component (interactive: heart toggle, close, copy) |
| TR2 | React Portal to document.body for modal overlay |
| TR3 | Reuse existing `HeartButton` and `CopyLinkButton` components |
| TR4 | Reuse existing `KudoPostSender` layout pattern for sender→receiver display |
| TR5 | Accept a `KudoPost` data object as prop |
| TR6 | TDD approach — tests before implementation |

---

## Data Requirements

### Input (Props)

| Field | Type | Required | Source |
|-------|------|----------|--------|
| kudoPost | KudoPost | Yes | From feed data |
| isOpen | boolean | Yes | Parent state |
| onClose | () => void | Yes | Parent callback |

### Display Fields (from KudoPost)

| Field | Display |
|-------|---------|
| sender | Avatar + Name + Department + Star Rating + Badge |
| receiver | Avatar + Name + Department + Star Rating + Badge |
| timestamp | Formatted "HH:mm - MM/DD/YYYY" |
| category | Badge pill (e.g., "Legend Hero") |
| title | Uppercase bold text |
| content | Rich text in white card |
| media | Thumbnail gallery (80×80) |
| hashtags | Gold text chips |
| heartCount | Number next to heart icon |
| isHearted | Heart filled/outline state |

---

## API Requirements (Predicted)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| /api/kudos/:id | GET | Fetch single Kudo detail (if not already in feed data) |
| /api/kudos/:id/heart | POST | Toggle heart (reuse existing) |

---

## State Management

- **isOpen**: Controlled by parent (feed page or card click handler)
- **Heart state**: Reuse `useHeartToggle` hook
- **Clipboard**: Reuse `CopyLinkButton` component
- **No new global state needed** — data comes from existing KudoPost objects
