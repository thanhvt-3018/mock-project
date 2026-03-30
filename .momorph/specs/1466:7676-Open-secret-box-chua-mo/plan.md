# Implementation Plan: Open Secret Box - Chưa Mở

**Frame**: `1466:7676-Open-secret-box-chua-mo`
**Date**: 2026-03-10
**Spec**: `specs/1466:7676-Open-secret-box-chua-mo/spec.md`

---

## Summary

Implement the "Open Secret Box" modal — a gamification overlay triggered from the Kudos Stats sidebar. The modal shows an unopened gift box that users click to reveal a random badge. It displays the remaining count of Secret Boxes and provides interactive gift-opening UX with loading/disabled states. Implementation follows the existing `AddLinkDialog` modal pattern (fixed overlay, focus trap, Escape-to-close, backdrop click) adapted to the dark-themed Secret Box design.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, TailwindCSS 4.x
**Database**: Supabase (not yet connected — mock-first approach)
**Testing**: Vitest 4.x + @testing-library/react + @testing-library/user-event
**State Management**: React useState + custom hooks
**API Style**: REST (predicted endpoints, mock-first)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (PascalCase components, camelCase hooks, feature-based folders)
- [x] Uses approved libraries and patterns (React 19, TailwindCSS 4.x, no new dependencies)
- [x] Adheres to folder structure guidelines (`src/components/kudos/`, `src/hooks/`, `src/types/`)
- [x] Meets security requirements (auth check via Supabase, input validation via Zod when API ready)
- [x] Follows testing standards (TDD mandatory, unit tests for all components and hooks)

**Violations**: None. All implementation uses existing approved stack.

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based under `src/components/kudos/` (consistent with existing Kudos components)
- **Modal Pattern**: Follow `AddLinkDialog` pattern — fixed overlay with `z-50`, backdrop click-to-close, Escape key, focus trap. NOT using React portal (existing codebase pattern uses simple fixed div approach)
- **Styling Strategy**: TailwindCSS utility classes with design tokens from `design-style.md`
- **State Management**: Custom `useSecretBox` hook manages modal open/close, remaining count, loading state, and box-open action
- **Data Fetching**: Mock-first — all data from `src/data/mock-kudos.ts` until backend APIs are ready

### State Flow

```
StatsCard (button click)
  → onOpenSecretBox callback
    → SecretBoxModal (isOpen=true)
      → useSecretBox hook (manages remainingCount, isLoading, openBox action)
        → Click gift box → openBox() → mock random badge → decrement count
        → Click × or backdrop or Escape → onClose()
```

### Integration Points

- **Existing Components**: `StatsCard.tsx` (add onClick handler), `CloseIcon.tsx` (reuse), `KudosStatsSidebar.tsx` (pass modal state)
- **Existing Types**: `SecretBoxStatus`, `UserStats` in `src/types/kudos.ts`
- **Existing Mock Data**: `mockUserStats` in `src/data/mock-kudos.ts`

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/1466:7676-Open-secret-box-chua-mo/
├── spec.md              # Feature specification
├── design-style.md      # Design specifications
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### Source Code (affected areas)

```text
# New files
src/components/kudos/SecretBoxModal.tsx              # Main modal component (client)
src/components/kudos/SecretBoxImage.tsx               # Gift box image + sparkle overlay (client)
src/hooks/useSecretBox.ts                             # Secret box state management hook
src/components/kudos/__tests__/SecretBoxModal.test.tsx
src/components/kudos/__tests__/SecretBoxImage.test.tsx
src/hooks/__tests__/useSecretBox.test.tsx

# Modified files
src/components/kudos/StatsCard.tsx                    # Add onOpenSecretBox callback prop
src/components/kudos/KudosStatsSidebar.tsx             # Manage modal open state, render SecretBoxModal
src/types/kudos.ts                                     # Add Badge type if needed
src/data/mock-kudos.ts                                 # Add mock secret box data
src/components/kudos/__tests__/StatsCard.test.tsx      # Update tests for new prop

# Assets
public/assets/kudos/secret-box-unopened.svg            # Gift box image (from Figma)
public/assets/kudos/secret-box-sparkle.png             # Sparkle effect overlay (from Figma)
```

### Dependencies

No new dependencies required. All implementation uses existing stack.

---

## Implementation Strategy

### Phase 0: Asset Preparation
- Download gift box image (Node 1466:7686) → `public/assets/kudos/secret-box-unopened.svg`
- Download sparkle effect (Node 1466:7685) → `public/assets/kudos/secret-box-sparkle.png`
- CloseIcon already exists at `src/components/ui/icons/CloseIcon.tsx` — reuse as-is

### Phase 1: Foundation
- Add `Badge` type and `SecretBoxOpenResult` type to `src/types/kudos.ts`
- Add mock secret box data to `src/data/mock-kudos.ts` (mock boxes array, mock open function with random badge selection)
- Create `useSecretBox` hook: manages `remainingCount`, `isLoading`, `isOpen`, `openBox()`, `close()`

### Phase 2: Core Modal UI (US1 — View Modal, P1)
- Create `SecretBoxImage` component: gift box + sparkle overlay, hover effect, disabled state
- Create `SecretBoxModal` component: overlay, modal container, title bar with close button, dividers, instruction text, gift box area, remaining count display
- All visual specs from `design-style.md`: #00101A bg, #FFEA9E gold, Montserrat font, 652px width, 13px radius

### Phase 3: Box Interaction (US2 — Open Box, P1)
- Wire `openBox()` action in `SecretBoxImage` click handler
- Add loading state (cursor: wait, pointer-events: none)
- Add debounce/disable during API call
- Decrement remaining count on success

### Phase 4: Integration (US1 + US2)
- Update `StatsCard` to accept `onOpenSecretBox` callback prop
- Update `KudosStatsSidebar` to manage modal state and render `SecretBoxModal`
- Wire remaining count from `mockUserStats.secretBoxesRemaining`

### Phase 5: Edge Cases (US3 — No Boxes Remaining, P2)
- Hide instruction text when count = 0
- Disable box click when count = 0 (cursor: not-allowed, opacity: 0.5)
- Show "00" in count display

### Phase 6: Polish
- Animations: fade-in overlay (200ms ease-out), scale modal entry
- Gift box hover: scale(1.02) + brightness(1.1)
- Close button hover: opacity 0.7
- Responsive: mobile (max-w-90vw, title 20px, padding 16px 12px)
- Accessibility: focus trap, Escape key, aria-label, role="dialog", aria-modal

---

## Component Architecture

### SecretBoxModal (client component)

```
Props: { isOpen, remainingCount, isLoading, onOpenBox, onClose }

Structure:
├── Overlay (fixed inset-0 z-50 bg-black/70)
├── Modal Container (652px, #00101A, rounded-xl)
│   ├── Title Bar (flex row, space-between)
│   │   ├── Title "KHÁM PHÁ SECRET BOX CỦA BẠN" (26px, 700, #FFEA9E)
│   │   └── CloseIcon button (19×19, white, hover:opacity-70)
│   ├── Divider (h-px, #2E3940)
│   ├── Instruction "Click vào box để mở" (13px, 700, white) — hidden when count=0
│   ├── SecretBoxImage (557×557, clickable)
│   ├── Divider (h-px, #2E3940)
│   └── Remaining Count (flex row, gap-6)
│       ├── Label "Secretbox chưa mở" (13px, 700, white)
│       └── Number "05" (29px, 700, #FFEA9E, padStart 2 "0")
```

### SecretBoxImage (client component)

```
Props: { disabled, isLoading, onClick }

Structure:
├── Container (557×557, relative, cursor logic)
│   ├── Box SVG (558×558, aspect-ratio 1:1)
│   └── Sparkle PNG (547×547, absolute, pointer-events-none)

States:
- Default: cursor-pointer
- Hover: scale(1.02), brightness(1.1)
- Disabled (count=0): cursor-not-allowed, opacity-0.5
- Loading: cursor-wait, pointer-events-none
```

### useSecretBox Hook

```
Input: { initialCount: number }
Output: {
  remainingCount: number
  isLoading: boolean
  openBox: () => Promise<Badge | null>
}

Logic:
- openBox(): set isLoading=true → mock delay → random badge → decrement count → set isLoading=false → return badge
- Badge selection uses weighted random: Stay Gold 30%, Flow to Horizon 25%, Touch of Light 20%, Beyond the Boundary 10%, Revival 10%, Root Further 5%
```

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: Modal open/close, box click → state update → count change
- [x] **User workflows**: Button click → modal opens → click box → count decrements → close modal
- [ ] **External dependencies**: API calls (deferred — mock-first)

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Modal open/close, box click flow, count display |
| App ↔ External API | Deferred | Mock API for now, real API later |

### Test Environment

- **Environment type**: Local (Vitest + jsdom)
- **Test data strategy**: Mock data from `src/data/mock-kudos.ts`
- **Isolation approach**: Fresh state per test (React Testing Library render)

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| API calls | Mock function | Backend not built yet |
| Clipboard | Mock (existing pattern) | jsdom limitation |
| Image assets | Stub/ignore | Not relevant to logic tests |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Modal renders with all elements when isOpen=true
   - [x] Modal does not render when isOpen=false
   - [x] Click close button calls onClose
   - [x] Click backdrop calls onClose
   - [x] Escape key calls onClose
   - [x] Click box triggers openBox and decrements count
   - [x] Remaining count displays zero-padded (e.g., "05")

2. **Error Handling**
   - [x] Loading state disables box click
   - [x] API failure shows error, no count change (mock)

3. **Edge Cases**
   - [x] Count = 0: instruction hidden, box disabled, shows "00"
   - [x] Rapid clicks debounced (only one API call)

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| SecretBoxModal | 90%+ | High |
| SecretBoxImage | 85%+ | High |
| useSecretBox hook | 90%+ | High |
| StatsCard (updated) | 80%+ | Medium |

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| SVG asset rendering issues | Low | Medium | Test with Next.js Image and fallback to img tag |
| Focus trap conflicts with other modals | Low | Low | Only one modal can be open at a time |
| Animation performance on mobile | Low | Low | Use CSS transitions (GPU-accelerated), no JS animation |
| Badge distribution accuracy | Low | Medium | Mock uses weighted random; real logic will be server-side |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved
- [x] `design-style.md` complete with all visual specs
- [x] Codebase research complete (AddLinkDialog pattern identified)
- [x] Media assets available (gift box SVG, sparkle PNG from Figma)

### External Dependencies

- Figma media download URLs (time-limited, download during Phase 0)
- Backend API endpoints (deferred — mock-first approach)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order

---

## Notes

- The modal follows the established `AddLinkDialog` pattern (fixed div, not React portal) for consistency with existing codebase
- Badge distribution probabilities are defined in spec but will be mocked client-side; real distribution logic must be server-side
- The "opened" state modal (showing prize result) is a separate frame and out of scope
- CloseIcon component already exists and is reusable as-is
- `StatsCard` currently has a non-functional button — this implementation wires it up with an `onOpenSecretBox` callback
- Count format uses `.toString().padStart(2, "0")` for consistent 2-digit display
- Media assets have time-limited download URLs — must be downloaded in Phase 0
