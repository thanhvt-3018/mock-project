# Feature Specification: Floating Action Button — Expanded State

**Frame ID**: `313:9139`
**Frame Name**: `Floating Action Button - phim nổi chức năng 2`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Related**: `313:9137` (collapsed FAB — already implemented as `WidgetButton`)
**Created**: 2026-03-24
**Status**: Draft

---

## Overview

Enhances the existing `WidgetButton` (collapsed FAB) to toggle into an expanded state showing two action buttons stacked vertically above a red close button. The collapsed state (pencil / SAA icon pill) is already implemented. This spec adds the toggle + expanded menu.

**Expanded menu items:**
1. **"Thể lệ"** — Opens rules/regulations page (links to frame `3204:6051`)
2. **"Viết KUDOS"** — Opens the Write Kudo modal (links to frame `520:11602`)
3. **Close button (×)** — Red circle, collapses back to the default WidgetButton

---

## User Stories

### US1: Toggle FAB Open/Close [P1]

**As a** user on any page
**I want to** click the FAB to reveal quick action buttons
**So that** I can quickly access "Viết KUDOS" or "Thể lệ"

#### Acceptance Scenarios

**Scenario 1: Open expanded menu**
- Given: The WidgetButton is in collapsed state (pencil / SAA pill)
- When: User clicks the button
- Then: The pill transforms into a vertical stack: "Thể lệ" button → "Viết KUDOS" button → red close (×) button
- And: The buttons animate in from bottom (slide up + fade in)

**Scenario 2: Close expanded menu**
- Given: The FAB is in expanded state
- When: User clicks the red × close button
- Then: The expanded buttons disappear
- And: The original WidgetButton pill reappears

**Scenario 3: Close on outside click**
- Given: The FAB is in expanded state
- When: User clicks anywhere outside the FAB area
- Then: The expanded menu closes and WidgetButton returns

---

### US2: Navigate from FAB Actions [P1]

**As a** user viewing the expanded FAB
**I want to** click "Viết KUDOS" to open the write modal or "Thể lệ" to see rules
**So that** I can perform these actions quickly from any page

#### Acceptance Scenarios

**Scenario 1: Click "Viết KUDOS"**
- Given: The FAB is expanded
- When: User clicks "Viết KUDOS"
- Then: The WriteKudoModal opens
- And: The FAB closes back to collapsed state

**Scenario 2: Click "Thể lệ"**
- Given: The FAB is expanded
- When: User clicks "Thể lệ"
- Then: Navigates to the rules page (or opens a rules modal/section)
- And: The FAB closes back to collapsed state

---

## Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR1 | WidgetButton click toggles between collapsed and expanded states | P1 |
| FR2 | Expanded state shows 2 action buttons + close button stacked vertically | P1 |
| FR3 | "Viết KUDOS" button: PencilIcon + "Viết KUDOS" text, opens WriteKudoModal | P1 |
| FR4 | "Thể lệ" button: SAAMiniIcon + "Thể lệ" text, navigates to rules | P1 |
| FR5 | Close button: red circle (#D4271D), white × icon, 56×56 | P1 |
| FR6 | Outside click closes expanded menu | P1 |
| FR7 | Smooth animation on open/close (slide up + opacity) | P2 |

## Technical Requirements

| ID | Requirement |
|----|-------------|
| TR1 | Modify existing `WidgetButton` component — add `isExpanded` state |
| TR2 | "use client" (already is) |
| TR3 | Click-outside close pattern (useRef + useEffect) |
| TR4 | "Viết KUDOS" triggers `onWriteKudo` callback (passed from page) |
| TR5 | "Thể lệ" uses `next/link` or callback |
| TR6 | TDD approach |

---

## Data Requirements

### State

| Field | Type | Purpose |
|-------|------|---------|
| isExpanded | boolean | Toggle collapsed/expanded |

### Callbacks

| Prop | Type | Purpose |
|------|------|---------|
| onWriteKudo | () => void | Opens WriteKudoModal from parent |

---

## API Requirements

None — purely client-side UI interaction.
