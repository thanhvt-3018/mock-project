# Feature Specification: Countdown Prelaunch Page

**Frame ID**: `2268:35127`
**Frame Name**: `Countdown - Prelaunch page`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-24
**Status**: Draft

---

## Overview

A full-screen prelaunch countdown page displayed before the SAA 2025 event begins. Shows a real-time countdown timer (days, hours, minutes) with a heading "Sự kiện sẽ bắt đầu sau" over the event's key visual background. This page replaces the normal homepage when the event hasn't started yet.

---

## User Stories

### US1: View Countdown Timer [P1]

**As a** Sunner visiting the SAA 2025 site before the event starts
**I want to** see a countdown showing how much time remains until the event
**So that** I know when the event will begin

#### Acceptance Scenarios

**Scenario 1: Countdown displays correctly**
- Given: The event has not started yet (target date is in the future)
- When: User visits the prelaunch page
- Then: Page shows "Sự kiện sẽ bắt đầu sau" heading
- And: Three countdown units are displayed: DAYS, HOURS, MINUTES
- And: Each unit shows 2-digit LED-style numbers (zero-padded)
- And: Background shows the SAA 2025 key visual artwork

**Scenario 2: Countdown updates in real-time**
- Given: The countdown page is visible
- When: One minute passes
- Then: The MINUTES value decreases by 1
- And: When MINUTES reaches 00, HOURS decreases by 1 and MINUTES resets to 59
- And: When HOURS reaches 00, DAYS decreases by 1 and HOURS resets to 23

**Scenario 3: Countdown reaches zero**
- Given: The countdown timer reaches 00 DAYS, 00 HOURS, 00 MINUTES
- When: The event start time is reached
- Then: All values show "00"
- And: User is redirected to the main homepage (or page refreshes to reveal content)

**Scenario 4: Event already started**
- Given: The current time is past the event start date
- When: User visits the prelaunch page URL
- Then: User is redirected to the main homepage

---

### US2: Responsive Display [P2]

**As a** user on a mobile device
**I want to** see the countdown properly on any screen size
**So that** I can check the countdown from my phone

#### Acceptance Scenarios

**Scenario 1: Mobile layout**
- Given: User is on a mobile device (< 768px)
- When: The page loads
- Then: The countdown digits are smaller but still readable
- And: The layout remains centered
- And: The key visual background covers the full viewport

---

## Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR1 | Display heading "Sự kiện sẽ bắt đầu sau" centered above timer | P1 |
| FR2 | Display 3 countdown units: DAYS (00-99), HOURS (00-23), MINUTES (00-59) | P1 |
| FR3 | Each digit rendered in a separate LED-style card (2 cards per unit) | P1 |
| FR4 | Timer updates every 60 seconds (or every second for smoother UX) | P1 |
| FR5 | Zero-pad all values to 2 digits | P1 |
| FR6 | Full-screen background with key visual artwork | P1 |
| FR7 | Redirect to homepage when countdown reaches zero | P2 |
| FR8 | Redirect immediately if event already started | P2 |

## Technical Requirements

| ID | Requirement |
|----|-------------|
| TR1 | "use client" component — uses `setInterval` for live countdown |
| TR2 | Target date configurable via environment variable or constant |
| TR3 | Reuse existing `useCountdown` hook if compatible, or create new one |
| TR4 | Page route: `/countdown` or conditionally render on `/` before event |
| TR5 | No header/footer — full-screen standalone page |
| TR6 | TDD approach — tests before implementation |

---

## Data Requirements

### Configuration

| Field | Type | Source | Example |
|-------|------|--------|---------|
| eventStartDate | ISO 8601 string | Environment variable or constant | "2025-11-15T09:00:00+07:00" |

### Computed Display

| Field | Type | Range | Format |
|-------|------|-------|--------|
| days | number | 0-99 | Zero-padded 2 digits ("00"-"99") |
| hours | number | 0-23 | Zero-padded 2 digits ("00"-"23") |
| minutes | number | 0-59 | Zero-padded 2 digits ("00"-"59") |

---

## API Requirements (Predicted)

No API needed — countdown is purely client-side calculation from a fixed target date.

---

## State Management

- **Target date**: Static constant or env var (no state needed)
- **Countdown values**: Computed from `Date.now()` vs target date, updated via `setInterval`
- **Redirect**: `useRouter().push('/')` when countdown ≤ 0
