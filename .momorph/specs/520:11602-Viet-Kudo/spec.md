# Feature Specification: Viết Kudo

**Frame ID**: `520:11602`
**Frame Name**: `Viết Kudo`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-17
**Status**: Draft

---

## Overview

A modal dialog for composing and sending Kudos (appreciation messages) to colleagues within the Sun* Annual Awards 2025 platform. Users can select a recipient, write a custom title ("Danh hiệu"), compose a rich-text message with formatting tools, add hashtags, attach images, and optionally send anonymously. The modal is triggered from the Kudos page input bar ("Hôm nay, bạn muốn gửi lời cảm ơn đến ai?").

---

## User Scenarios & Testing

### User Story 1 — Compose & Send a Kudo (Priority: P1)

As a logged-in user, I want to compose and send a Kudo to a colleague with a message, title, and hashtags, so that I can publicly recognize their contribution.

**Why this priority**: Core feature — the entire Kudos system depends on users being able to create Kudos posts.

**Independent Test**: Open modal → fill all required fields (recipient, danh hiệu, message, hashtag) → click "Gửi" → modal closes and Kudo is submitted.

**Acceptance Scenarios**:

1. **Given** user is on /kudos and clicks the compose input bar, **When** the modal opens, **Then** it displays the form with title "Gửi lời cám ơn và ghi nhận đến đồng đội", required fields (Người nhận, Danh hiệu, content textarea, Hashtag), and action buttons (Hủy, Gửi).

2. **Given** user has filled all required fields (recipient selected, danh hiệu entered, message written, at least 1 hashtag), **When** user clicks "Gửi", **Then** form is validated, data is submitted, loading state is shown, and modal closes on success.

3. **Given** user has NOT filled all required fields, **When** user clicks "Gửi", **Then** the button is disabled / validation errors are shown on empty required fields.

4. **Given** user is composing a Kudo, **When** user clicks "Hủy" or presses Escape, **Then** the modal closes and all changes are discarded.

---

### User Story 2 — Recipient Search & Selection (Priority: P1)

As a user composing a Kudo, I want to search and select a colleague as the recipient, so that the Kudo is addressed to the right person.

**Why this priority**: Required field — cannot send a Kudo without a recipient.

**Independent Test**: Open modal → type in "Người nhận" search field → see filtered suggestions → select one → field shows selected person.

**Acceptance Scenarios**:

1. **Given** the recipient field is empty, **When** user types characters, **Then** a dropdown shows filtered colleague suggestions (autocomplete).

2. **Given** suggestions are visible, **When** user clicks a suggestion, **Then** the recipient is selected and displayed in the field.

3. **Given** recipient field is empty, **When** user attempts to submit, **Then** validation error is shown (red border + message).

---

### User Story 3 — Rich Text Editor with Formatting (Priority: P1)

As a user composing a Kudo, I want to format my message with bold, italic, strikethrough, lists, links, and quotes, so that my appreciation message is well-presented.

**Why this priority**: Core content creation — the textarea with toolbar is the main content area.

**Independent Test**: Open modal → click formatting buttons (B, I, S, list, link, quote) → text formatting is applied → type "@" + name → mention suggestion appears.

**Acceptance Scenarios**:

1. **Given** the editor is focused, **When** user clicks Bold (B) button, **Then** text is toggled bold. Same for Italic (I), Strikethrough (S), Numbered List, Quote.

2. **Given** the editor is focused, **When** user clicks the Link button, **Then** a link insertion dialog opens for entering URL.

3. **Given** user types "@" followed by a name, **When** suggestions appear, **Then** user can select a colleague to mention.

4. **Given** the content field is empty, **When** user tries to submit, **Then** validation error is shown.

---

### User Story 4 — Hashtag Selection (Priority: P1)

As a user composing a Kudo, I want to add hashtags to categorize my Kudo, so that it appears in the right filters and categories.

**Why this priority**: Required field — Kudo must have at least 1 hashtag.

**Independent Test**: Open modal → click "+ Hashtag" → select/add tags → see chip tags → remove one by clicking "x".

**Acceptance Scenarios**:

1. **Given** user clicks "+ Hashtag" button, **When** dropdown opens, **Then** user can select from predefined hashtags or type a custom one.

2. **Given** user has added hashtags, **When** they are displayed as chips, **Then** each chip has an "x" button to remove it.

3. **Given** 5 hashtags are already added, **When** user tries to add more, **Then** the "+ Hashtag" button is hidden or disabled (max 5).

4. **Given** no hashtags are selected, **When** user tries to submit, **Then** validation error is shown.

---

### User Story 5 — Image Attachment (Priority: P2)

As a user composing a Kudo, I want to attach images, so that I can include photos with my appreciation.

**Why this priority**: Optional enhancement — images are not required to send a Kudo.

**Independent Test**: Open modal → click "+ Image" → select file → thumbnail appears → click "x" to remove.

**Acceptance Scenarios**:

1. **Given** user clicks "+ Image" button, **When** file picker opens and user selects an image, **Then** a thumbnail (80x80) appears in the image row.

2. **Given** 5 images are attached, **When** all slots are full, **Then** the "+ Image" button is hidden.

3. **Given** an image thumbnail is displayed, **When** user clicks the red "x" button on it, **Then** the image is removed.

---

### User Story 6 — Anonymous Sending (Priority: P2)

As a user composing a Kudo, I want the option to send anonymously, so that I can appreciate colleagues without revealing my identity.

**Why this priority**: Optional feature — anonymous mode is a toggle, not required.

**Independent Test**: Open modal → check "Gửi lời cám ơn và ghi nhận ẩn danh" checkbox → submit → Kudo is sent without sender identity.

**Acceptance Scenarios**:

1. **Given** the checkbox is unchecked, **When** user checks it, **Then** the anonymous mode is enabled (may show an additional name field).

2. **Given** anonymous mode is enabled, **When** user submits, **Then** the Kudo is created with sender marked as anonymous.

---

### User Story 7 — Danh Hiệu (Title/Badge) Input (Priority: P1)

As a user composing a Kudo, I want to give a custom title ("Danh hiệu") to my colleague, so that the Kudo has a personalized heading.

**Why this priority**: Required field shown prominently in the form.

**Independent Test**: Open modal → type in "Danh hiệu" field → see helper text → submit with value.

**Acceptance Scenarios**:

1. **Given** the danh hiệu field is empty, **When** user types a title, **Then** it displays in the input with placeholder "Dành tặng một danh hiệu cho đồng đội".

2. **Given** the field is empty, **When** user tries to submit, **Then** validation error is shown (required field).

---

## Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR1 | Modal opens when user clicks compose input bar on /kudos | P1 |
| FR2 | Người nhận field: searchable dropdown, autocomplete, required | P1 |
| FR3 | Danh hiệu field: text input, required, displayed as Kudo title | P1 |
| FR4 | Rich text editor: Bold, Italic, Strikethrough, Numbered List, Link, Quote toolbar | P1 |
| FR5 | "@" mention: type "@" + name to mention colleagues | P1 |
| FR6 | Hashtag field: add/remove chips, min 1, max 5, required | P1 |
| FR7 | Image attachment: upload thumbnails, max 5, optional, 80x80 preview with delete | P2 |
| FR8 | Anonymous toggle: checkbox to send without revealing identity | P2 |
| FR9 | Gửi button: disabled until required fields filled, submits and closes modal | P1 |
| FR10 | Hủy button: closes modal, discards all changes | P1 |
| FR11 | "Tiêu chuẩn cộng đồng" link in toolbar area | P3 |

---

## Technical Requirements

| ID | Requirement |
|----|-------------|
| TR1 | Modal rendered via React Portal for proper overlay behavior |
| TR2 | Rich text editor — use a lightweight library (e.g., Tiptap) or custom contentEditable |
| TR3 | Image upload: client-side preview before upload, max 5 files |
| TR4 | Form validation: client-side with error states per field |
| TR5 | Keyboard: Escape closes modal, Tab navigation through fields |
| TR6 | All interactive elements have focus-visible outlines |

---

## Data Requirements

### Input Fields

| Field | Type | Required | Validation | Max Length |
|-------|------|----------|------------|-----------|
| Người nhận | Search/Select | Yes | Must select from list | - |
| Danh hiệu | Text | Yes | Non-empty | - |
| Content | Rich Text | Yes | Non-empty | - |
| Hashtag | Tag Array | Yes | Min 1, Max 5 | - |
| Images | File Array | No | Max 5 files, image types | - |
| Anonymous | Boolean | No | Default: false | - |

---

## API Requirements (Predicted)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/kudos` | POST | Submit new Kudo (recipient, title, content, hashtags, images, anonymous) |
| `/api/users/search` | GET | Search colleagues for recipient autocomplete (query param) |
| `/api/hashtags` | GET | Get available/suggested hashtags |
| `/api/upload` | POST | Upload image attachment, return URL |

---

## State Management

### Local Component State
- `recipient`: selected user object or null
- `title`: string (danh hiệu)
- `content`: rich text HTML string
- `hashtags`: string[] (max 5)
- `images`: File[] with preview URLs (max 5)
- `isAnonymous`: boolean
- `isSubmitting`: boolean (loading state)
- `errors`: Record<string, string> (per-field validation errors)

### Modal State
- `isOpen`: boolean — controlled by parent (KudosPage or KudosInputBar)
- Close on: Hủy click, Escape key, successful submission

---

## Notes

- The modal background is `rgba(255, 248, 225, 1)` (#FFF8E1) — warm cream, distinct from the dark page background
- The "Tiêu chuẩn cộng đồng" link in the toolbar is a community guidelines reference
- Helper text below Danh hiệu: "Ví dụ: Người truyền động lực cho tôi. Danh hiệu sẽ hiển thị làm tiêu đề Kudos của bạn."
- Helper text below textarea: 'Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác'
- See `design-style.md` for complete visual specifications
