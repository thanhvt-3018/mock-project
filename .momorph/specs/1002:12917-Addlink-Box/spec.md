# Feature Specification: Addlink Box

**Frame ID**: `1002:12917`
**Frame Name**: `Addlink Box`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-06
**Status**: Draft

---

## Overview

The Addlink Box is a modal dialog that allows content editors to insert a hyperlink into their content. Users provide a display text ("Nội dung") and a URL, then save or cancel. The dialog validates both fields before allowing submission.

---

## User Scenarios & Testing

### User Story 1 - Add a Valid Link (Priority: P1)

**As a** content editor
**I want to** add a hyperlink with display text and URL
**So that** I can embed clickable links in my content

**Why this priority**: Core feature — without this, the dialog has no purpose

**Independent Test**: Open dialog, enter text and URL, click Save, verify link is inserted

**Acceptance Scenarios**:

1. **Given** the Add link dialog is open, **When** user enters "Click here" in the Text field and "https://example.com" in the URL field and clicks Save, **Then** the link is saved with the provided values and the dialog closes
2. **Given** the Add link dialog is open with valid data, **When** user clicks Save, **Then** a loading indicator appears on the Save button during submission

---

### User Story 2 - Validation Feedback (Priority: P1)

**As a** content editor
**I want to** see clear error messages when my input is invalid
**So that** I can correct my mistakes before submitting

**Why this priority**: Essential for usability — prevents invalid data submission

**Independent Test**: Leave fields empty, click Save, verify error messages appear

**Acceptance Scenarios**:

1. **Given** the dialog is open, **When** user clicks Save with both fields empty, **Then** both fields show "This field is required." error messages
2. **Given** the dialog is open, **When** user enters only whitespace in Text field, **Then** error "Please enter valid text content." is shown
3. **Given** the dialog is open, **When** user enters "not-a-url" in URL field, **Then** error "Please enter a valid URL (e.g. https://example.com)." is shown
4. **Given** the dialog is open, **When** user enters a string longer than 100 characters in Text field, **Then** error "Text must not exceed 100 characters." is shown
5. **Given** the dialog is open, **When** user enters a URL longer than 2048 characters, **Then** error "URL must not exceed 2048 characters." is shown
6. **Given** the dialog is open, **When** user enters a URL shorter than 5 characters, **Then** error "URL must be at least 5 characters." is shown

---

### User Story 3 - Cancel Without Saving (Priority: P2)

**As a** content editor
**I want to** cancel and close the dialog without saving
**So that** I can discard my changes if I change my mind

**Why this priority**: Important but secondary to core save functionality

**Independent Test**: Enter data, click Cancel, verify dialog closes without saving

**Acceptance Scenarios**:

1. **Given** the dialog is open with data entered, **When** user clicks Cancel, **Then** the dialog closes and no data is saved

---

### User Story 4 - Save Button State Management (Priority: P2)

**As a** content editor
**I want to** see the Save button disabled when fields are invalid
**So that** I know I need to fix my input before saving

**Why this priority**: Enhances UX by preventing invalid submissions

**Independent Test**: Open dialog, verify Save is disabled, fill valid data, verify Save becomes enabled

**Acceptance Scenarios**:

1. **Given** the dialog just opened with empty fields, **When** user observes the Save button, **Then** it is disabled
2. **Given** both fields have valid values, **When** user observes the Save button, **Then** it is enabled and clickable
3. **Given** both fields are valid, **When** user clears the Text field, **Then** the Save button becomes disabled again

---

### Edge Cases

- What happens when user enters only whitespace in Text field? → Error: "Please enter valid text content."
- What happens when URL uses `http://` instead of `https://`? → Accepted (both http and https are valid)
- What happens when Text field is exactly 100 characters? → Accepted (boundary value)
- What happens when URL is exactly 5 characters? → Accepted (boundary value)

---

## UI/UX Requirements

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Dialog Container | Modal with warm yellow background (#FFF8E1), 24px radius | Appears as overlay |
| Title | "Thêm đường dẫn" heading, Montserrat 32px bold | Static display |
| Text Label | "Nội dung" label, Montserrat 22px bold | Click transfers focus to input |
| Text Input | Single-line text field, 56px height, border #998C5F | Focus, blur, type |
| URL Label | "URL" label, Montserrat 22px bold | Static display |
| URL Input | Single-line URL field, 56px height, border #998C5F | Focus, blur, type |
| Cancel Button | "Hủy" with X icon, outlined style | Click closes dialog |
| Save Button | "Lưu" with link icon, filled yellow (#FFEA9E) | Click validates & saves |

**Visual specifications**: See [design-style.md](./design-style.md)

### Navigation Flow

- **From**: Content editor toolbar/context menu → triggers dialog open
- **To (Save)**: Dialog closes, link data is passed back to editor
- **To (Cancel)**: Dialog closes, no changes applied

### Responsive Behavior

- **Mobile (<768px)**: Dialog fills width with 16px margin, field labels stack above inputs, buttons stack vertically
- **Tablet (768-1023px)**: Same as desktop layout, max-width 752px
- **Desktop (≥1024px)**: Fixed 752px width as designed

### Accessibility Requirements

- Dialog MUST trap focus within itself when open
- ESC key SHOULD close the dialog (equivalent to Cancel)
- Tab order: Text Input → URL Input → Cancel → Save
- Labels MUST be associated with inputs via `htmlFor`/`id`
- Error messages MUST be announced to screen readers via `aria-live`

---

## Requirements

### Functional Requirements

- **FR-001**: System MUST display a modal dialog with title "Thêm đường dẫn"
- **FR-002**: System MUST provide a Text input field labeled "Nội dung" (required, 1-100 characters, no whitespace-only)
- **FR-003**: System MUST provide a URL input field labeled "URL" (required, 5-2048 characters, valid http/https format)
- **FR-004**: System MUST validate both fields on blur and on Save click
- **FR-005**: System MUST display specific error messages for each validation failure
- **FR-006**: Save button MUST be disabled when required inputs are empty or invalid
- **FR-007**: Save button MUST show a loading indicator during submission
- **FR-008**: Cancel button MUST close the dialog without saving, discarding all input
- **FR-009**: System MUST pass the text and URL values back to the calling component on successful save

### Technical Requirements

- **TR-001**: Dialog MUST be implemented as a client component (`"use client"`)
- **TR-002**: Form validation MUST use controlled components with React state
- **TR-003**: Input validation SHOULD use Zod schemas for consistency (per constitution)
- **TR-004**: Component MUST follow the project folder structure: `src/components/ui/` or `src/components/addlink/`
- **TR-005**: All types MUST be defined in `src/types/`

### Key Entities

- **LinkData**: `{ text: string; url: string }` — the data passed back to the content editor on save

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| N/A | N/A | This is a client-side dialog; no direct API calls predicted. Link data is passed back to the parent component via callback. | N/A |

---

## State Management

### Local Component State

| State | Type | Default | Purpose |
|-------|------|---------|---------|
| text | string | "" | Text input value |
| url | string | "" | URL input value |
| textError | string \| null | null | Text field error message |
| urlError | string \| null | null | URL field error message |
| isSubmitting | boolean | false | Loading state during save |

### Props (from parent)

| Prop | Type | Purpose |
|------|------|---------|
| isOpen | boolean | Controls dialog visibility |
| onSave | (data: LinkData) => void \| Promise<void> | Callback when link is saved |
| onCancel | () => void | Callback when dialog is cancelled |

---

## Constitution Compliance

- **I. Clean Code**: Single-responsibility dialog component with clear props interface
- **II. Test-First**: Unit tests for validation logic; integration test for dialog flow
- **III. Responsive**: Mobile/tablet/desktop breakpoints defined
- **IV. Security**: Input sanitization on text and URL fields; URL format validation
- **V. Type Safety**: All props, state, and LinkData typed; Zod schema for validation

---

## Success Criteria

- **SC-001**: Users can successfully add a link with valid text and URL
- **SC-002**: All validation error messages display correctly for each invalid input scenario
- **SC-003**: Dialog closes cleanly on both Save and Cancel without memory leaks
- **SC-004**: Component renders correctly on mobile, tablet, and desktop

---

## Out of Scope

- Editing an existing link (separate dialog or feature)
- Link preview/unfurl functionality
- Drag-and-drop link insertion
- Link target selection (new tab vs same tab)

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] Parent component (content editor) provides callback props
- [ ] Montserrat font loaded in the application

---

## Notes

- The dialog uses Vietnamese text for labels ("Thêm đường dẫn", "Nội dung", "Hủy", "Lưu") — these should remain as-is per the Figma design
- The warm yellow color palette (#FFF8E1, #FFEA9E) is consistent with the project's design system
- Close (X) and Link icons must be implemented as Icon Components per the design-style.md notes
