# Feature Specification: Language Selector

**Frame ID**: `186:1695`
**Frame Name**: `Language`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Related Frame**: `721:4942` (Dropdown-ngôn ngữ — opened state)
**Created**: 2026-03-23
**Status**: Draft

---

## Overview

A language selector dropdown component in the Header bar. Clicking the current language button (e.g., "VN" with flag) opens a dropdown showing available languages. Selecting a language switches the entire app's locale and closes the dropdown.

**Supported Languages:**
- **VN** — Tiếng Việt (Vietnamese) — default
- **EN** — English

**Note**: The Figma asset frame (186:1695) shows 3 flags (VN, JP, EN), but the dropdown variant (721:4942) shows only VN and EN. Implementation follows the dropdown with **2 languages**: VN and EN.

---

## User Stories

### US1: Switch Language [P1]

**As a** Sunner using the SAA 2025 platform
**I want to** switch the interface language between Vietnamese and English
**So that** I can use the platform in my preferred language

#### Acceptance Scenarios

**Scenario 1: Open language dropdown**
- Given: User is on any page, header shows "VN" (or current language)
- When: User clicks the language button in the header
- Then: A dropdown appears below the button with language options (VN, EN)
- And: The current language option is highlighted/active

**Scenario 2: Switch to English**
- Given: The dropdown is open, current language is VN
- When: User clicks "EN" option
- Then: The dropdown closes
- And: The header button text changes to "EN" with UK flag
- And: All page text switches to English (via i18n/locale change)

**Scenario 3: Close dropdown without changing**
- Given: The dropdown is open
- When: User clicks outside the dropdown, or presses Escape
- Then: The dropdown closes without changing language

**Scenario 4: Persist language preference**
- Given: User switches to EN
- When: User navigates to another page or refreshes
- Then: EN remains selected (persisted via cookie or URL locale)

---

### US2: Display Current Language [P1]

**As a** user
**I want to** see which language is currently active
**So that** I know which locale I'm using

#### Acceptance Scenarios

**Scenario 1: Default display**
- Given: User visits the site for the first time
- When: The page loads
- Then: The header shows "VN" with Vietnamese flag icon and chevron down

**Scenario 2: Active state in dropdown**
- Given: User opens the language dropdown
- When: VN is the current language
- Then: The VN option has a highlighted/active background
- And: The EN option has no highlight

---

## Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR1 | Language button in header shows current locale code + flag icon + chevron | P1 |
| FR2 | Clicking button opens dropdown with available languages | P1 |
| FR3 | Each option shows flag icon + locale code (VN, EN) | P1 |
| FR4 | Active language has highlighted background in dropdown | P1 |
| FR5 | Clicking an option switches locale and closes dropdown | P1 |
| FR6 | Dropdown closes on click outside or Escape key | P1 |
| FR7 | Language preference persisted across navigation | P1 |
| FR8 | All static text on the page changes when locale switches | P2 |

## Technical Requirements

| ID | Requirement |
|----|-------------|
| TR1 | Use Next.js internationalization (i18n) with `next-intl` or URL-based locale routing |
| TR2 | Language button is a "use client" component (interactive dropdown) |
| TR3 | Flag icons as React components or small image assets |
| TR4 | Locale stored in cookie (`NEXT_LOCALE`) for persistence |
| TR5 | Dropdown positioned absolutely below the button, z-index above content |
| TR6 | Close on outside click (useEffect click listener) and Escape key |
| TR7 | TDD approach — tests before implementation |

---

## Data Requirements

### Language Options

| Code | Label | Flag | Default |
|------|-------|------|---------|
| vi | VN | 🇻🇳 Vietnamese flag | Yes |
| en | EN | 🇬🇧 UK flag | No |

### State

| Field | Type | Purpose |
|-------|------|---------|
| currentLocale | "vi" \| "en" | Active language |
| isDropdownOpen | boolean | Dropdown visibility |

---

## API Requirements (Predicted)

No API needed — language switching is client-side with cookie persistence and URL locale prefix.

---

## State Management

- **currentLocale**: Read from Next.js locale context or cookie
- **isDropdownOpen**: Local component state (useState)
- **Persistence**: Cookie `NEXT_LOCALE` set on language change
- **No global state needed** — locale is managed by Next.js routing
