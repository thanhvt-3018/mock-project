# Feature Specification: Viết Kudo — Error State & Nickname

**Frame ID**: `662:13035`
**Frame Name**: `Viết KUDO - Lỗi chưa điền đủ thông tin đã ấn gửi`
**Related Feature**: `520:11602-Viet-Kudo` (base modal)
**Created**: 2026-03-23

---

## Overview

This spec covers **enhancements** to the existing "Viết Kudo" modal:
1. Form-level validation error message when submitting with missing required fields
2. Character counter for the text editor (0/1.000)
3. Anonymous nickname field that appears when "Gửi ẩn danh" checkbox is enabled
4. Removal of the "Danh hiệu" field (replaced by direct editor flow)

**Note**: This is NOT a new screen — it updates the existing `WriteKudoModal` and related components.

---

## User Stories

### US1: Form Validation Error Message [P1]

**As a** user composing a Kudo
**I want to** see a clear error message when I click "Gửi" without filling required fields
**So that** I know exactly what needs to be completed

#### Acceptance Scenarios

**Scenario 1: Submit with missing fields**
- Given: The modal is open with some required fields empty
- When: User clicks "Gửi"
- Then: A red error message appears above the action bar: "Bạn cần điền đủ Người nhận, Lời nhắn gửi và Hashtag để gửi Kudos!"
- And: The "Gửi" button remains enabled (not disabled)
- And: The form is NOT submitted

**Scenario 2: Error clears when all fields filled**
- Given: The error message is visible
- When: User fills all required fields (recipient, content, hashtags)
- Then: The error message disappears automatically

**Scenario 3: Error clears on next submit attempt**
- Given: The error message is visible
- When: User clicks "Gửi" again with all required fields filled
- Then: The form submits successfully and modal closes

---

### US2: Character Counter [P1]

**As a** user writing a Kudo message
**I want to** see how many characters I've typed
**So that** I can stay within the limit

#### Acceptance Scenarios

**Scenario 1: Counter displays**
- Given: The editor is visible
- When: User types text
- Then: Counter shows "X/1.000" (current/max) aligned bottom-right below the editor
- And: Counter updates in real-time

**Scenario 2: At limit**
- Given: User has typed 1000 characters
- When: User tries to type more
- Then: Counter shows "1.000/1.000" and may change color to warn

---

### US3: Anonymous Nickname Field [P1]

**As a** user sending an anonymous Kudo
**I want to** provide a nickname instead of my real name
**So that** the recipient sees a friendly alias

#### Acceptance Scenarios

**Scenario 1: Nickname field appears on toggle**
- Given: The "Gửi lời cám ơn và ghi nhận ẩn danh" checkbox is unchecked
- When: User checks the checkbox
- Then: A "Nickname ẩn danh *" field appears below the checkbox
- And: The field is required (has red asterisk)

**Scenario 2: Nickname field disappears on untoggle**
- Given: The checkbox is checked and nickname field is visible
- When: User unchecks the checkbox
- Then: The nickname field disappears and its value is cleared

**Scenario 3: Nickname validation**
- Given: Anonymous mode is enabled
- When: User clicks "Gửi" without filling the nickname
- Then: The nickname field shows an error state (red border)
- And: The validation error message includes this field

---

## Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR1 | Show form-level error message in red (#CF1322) above action bar when submitting with missing required fields | P1 |
| FR2 | Error message text: "Bạn cần điền đủ Người nhận, Lời nhắn gửi và Hashtag để gửi Kudos!" | P1 |
| FR3 | Display character counter "X/1.000" below editor, right-aligned | P1 |
| FR4 | Show "Nickname ẩn danh *" text input when anonymous checkbox is checked | P1 |
| FR5 | Nickname field is required when visible — include in validation | P1 |
| FR6 | "Gửi" button should always be enabled — validation happens on click | P1 |
| FR7 | Remove "Danh hiệu" field from the form (not present in this design) | P1 |

## Technical Requirements

| ID | Requirement |
|----|-------------|
| TR1 | Update `useWriteKudo` hook to add `nickname` state and validation |
| TR2 | Update `WriteKudoModal` to show error message region with `aria-live="assertive"` |
| TR3 | Character counter must strip HTML tags before counting (plain text length) |
| TR4 | TDD approach — tests before implementation |

---

## Data Requirements

### New/Modified Fields

| Field | Type | Required | Validation | Default |
|-------|------|----------|------------|---------|
| nickname | string | When anonymous=true | Min 1 char, max 50 chars | "" |

### Validation Error Message

| Condition | Message |
|-----------|---------|
| Missing required fields on submit | "Bạn cần điền đủ Người nhận, Lời nhắn gửi và Hashtag để gửi Kudos!" |
