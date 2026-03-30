# Tasks: Open Secret Box - Chưa Mở

**Frame**: `1466:7676-Open-secret-box-chua-mo`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3)

---

## Phase 1: Setup (Asset Preparation)

**Purpose**: Download media assets and prepare project structure

- [x] T001 Download gift box SVG image (Node 1466:7686) to public/assets/kudos/secret-box-unopened.svg
- [x] T002 [P] Download sparkle effect PNG (Node 1466:7685) to public/assets/kudos/secret-box-sparkle.png

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Types, mock data, and shared hook required by ALL user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 Add Badge type and SecretBoxOpenResult type to src/types/kudos.ts
- [x] T004 Add mock secret box data (mockSecretBoxes array, mockOpenSecretBox function with weighted random badge selection) to src/data/mock-kudos.ts
- [x] T005 Write tests for useSecretBox hook (remainingCount, isLoading, openBox, decrement) in src/hooks/__tests__/useSecretBox.test.tsx
- [x] T006 Implement useSecretBox hook (initialCount, remainingCount, isLoading, openBox returns Badge) in src/hooks/useSecretBox.ts

**Checkpoint**: Foundation ready — types, mock data, and hook available for UI components

---

## Phase 3: User Story 1 — View Unopened Secret Box Modal (Priority: P1) 🎯 MVP

**Goal**: Modal appears with title, gift box image, instruction text, remaining count, and close button when triggered from Stats sidebar

**Independent Test**: Click "Mở Secret Box" button → modal appears → see "KHÁM PHÁ SECRET BOX CỦA BẠN" title → see gift box image → see "Secretbox chưa mở 05" count → see close (×) button → click × or backdrop or Escape → modal closes

### Tests (US1)

- [x] T007 [P] [US1] Write tests for SecretBoxImage component (renders box + sparkle, hover states, disabled state) in src/components/kudos/__tests__/SecretBoxImage.test.tsx
- [x] T008 [P] [US1] Write tests for SecretBoxModal component (renders when open, not when closed, all elements visible, close button calls onClose, backdrop click calls onClose, Escape key calls onClose, count zero-padded) in src/components/kudos/__tests__/SecretBoxModal.test.tsx

### Frontend (US1)

- [x] T009 [US1] Implement SecretBoxImage component (557×557 container, box SVG 558×558, sparkle PNG overlay 547×547, cursor-pointer, relative positioning) in src/components/kudos/SecretBoxImage.tsx
- [x] T010 [US1] Implement SecretBoxModal component (fixed overlay bg-black/70, modal 652px #00101A rounded-xl, title bar with CloseIcon, 2 dividers #2E3940, instruction text, SecretBoxImage, remaining count with zero-padded display, focus trap, Escape key handler) in src/components/kudos/SecretBoxModal.tsx

**Checkpoint**: User Story 1 complete — modal renders with all visual elements and can be opened/closed

---

## Phase 4: User Story 2 — Open a Secret Box (Priority: P1)

**Goal**: User clicks gift box image → loading state → random badge assigned → remaining count decrements

**Independent Test**: See gift box → click on it → loading state shown → box opens → remaining count decrements by 1 → loading state clears

### Tests (US2)

- [x] T011 [US2] Write tests for box click interaction (click triggers onOpenBox, loading disables click, count decrements after open) in src/components/kudos/__tests__/SecretBoxModal.test.tsx

### Frontend (US2)

- [x] T012 [US2] Wire openBox action in SecretBoxModal (pass onOpenBox to SecretBoxImage onClick, disable during isLoading, show loading cursor) in src/components/kudos/SecretBoxModal.tsx
- [x] T013 [US2] Add loading state styles to SecretBoxImage (cursor-wait, pointer-events-none when isLoading prop is true) in src/components/kudos/SecretBoxImage.tsx

**Checkpoint**: User Story 2 complete — clicking box triggers open action with loading state and count decrement

---

## Phase 5: User Story 3 — No Secret Boxes Remaining (Priority: P2)

**Goal**: When remaining count is 0, instruction text is hidden, box click is disabled, count shows "00"

**Independent Test**: Open modal with 0 remaining → instruction "Click vào box để mở" is not visible → click box → nothing happens → count shows "00"

### Tests (US3)

- [x] T014 [US3] Write tests for zero-remaining state (instruction hidden when count=0, box disabled with opacity-0.5 and cursor-not-allowed, count displays "00") in src/components/kudos/__tests__/SecretBoxModal.test.tsx

### Frontend (US3)

- [x] T015 [US3] Add conditional rendering for instruction text (hidden when remainingCount=0) in src/components/kudos/SecretBoxModal.tsx
- [x] T016 [US3] Add disabled state to SecretBoxImage (cursor-not-allowed, opacity-0.5, no click handler when disabled) in src/components/kudos/SecretBoxImage.tsx

**Checkpoint**: User Story 3 complete — zero-remaining state fully handled

---

## Phase 6: Integration

**Purpose**: Wire modal to existing Kudos page via StatsCard and KudosStatsSidebar

- [x] T017 Write tests for StatsCard onOpenSecretBox callback prop in src/components/kudos/__tests__/StatsCard.test.tsx
- [x] T018 Update StatsCard to accept and call onOpenSecretBox callback on button click in src/components/kudos/StatsCard.tsx
- [x] T019 Update KudosStatsSidebar to manage modal open state (useState), pass onOpenSecretBox to StatsCard, render SecretBoxModal with useSecretBox hook in src/components/kudos/KudosStatsSidebar.tsx

**Checkpoint**: Full integration — "Mở Secret Box" button opens modal, modal functions end-to-end

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Animations, responsive design, accessibility refinements

- [x] T020 [P] Add modal open/close animations (overlay fade 200ms ease-out, modal scale transition) in src/components/kudos/SecretBoxModal.tsx
- [x] T021 [P] Add gift box hover effect (scale 1.02, brightness 1.1, 200ms ease-in-out transition) and close button hover (opacity 0.7, 150ms) in src/components/kudos/SecretBoxImage.tsx and src/components/kudos/SecretBoxModal.tsx
- [x] T022 [P] Add responsive styles (mobile: max-w-[90vw], title 20px, padding 16px 12px; gift box width 100% aspect-square) in src/components/kudos/SecretBoxModal.tsx
- [x] T023 Add accessibility attributes (role="dialog", aria-modal="true", aria-labelledby, aria-label on close button) and verify focus trap works correctly in src/components/kudos/SecretBoxModal.tsx
- [x] T024 Run full test suite, verify build passes, and fix any issues

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — download assets immediately
- **Foundation (Phase 2)**: Depends on Phase 1 (assets needed for image paths) — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Phase 2 — core modal UI
- **US2 (Phase 4)**: Depends on Phase 3 — adds interaction to existing modal
- **US3 (Phase 5)**: Depends on Phase 3 — adds edge case handling to existing modal
- **Integration (Phase 6)**: Depends on Phase 4 + Phase 5 — wires everything together
- **Polish (Phase 7)**: Depends on Phase 6 — refinements across all components

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD)
- Component implementation follows test definitions
- Story complete before moving to next priority

### Parallel Opportunities

- **Phase 1**: T001 and T002 can run in parallel (independent asset downloads)
- **Phase 3**: T007 and T008 can run in parallel (independent test files)
- **Phase 5**: US3 can start after Phase 3 (independent of Phase 4/US2)
- **Phase 7**: T020, T021, T022 can run in parallel (different concerns, same files but non-conflicting changes)

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (setup + foundation)
2. Complete Phase 3 (US1 — view modal)
3. **STOP and VALIDATE**: Modal renders correctly with all visual elements
4. Complete Phase 4 (US2 — open box interaction)
5. **STOP and VALIDATE**: Box click flow works end-to-end

### Incremental Delivery

1. Setup + Foundation (Phase 1-2)
2. US1: View modal → Test → Verify
3. US2: Open box → Test → Verify
4. US3: Edge cases → Test → Verify
5. Integration (Phase 6) → Wire to page
6. Polish (Phase 7) → Animations, responsive, a11y

---

## Notes

- TDD is mandatory per constitution — write tests before implementation for each component
- Follow existing `AddLinkDialog` modal pattern for consistency
- CloseIcon already exists at `src/components/ui/icons/CloseIcon.tsx` — do NOT recreate
- Count format: `.toString().padStart(2, "0")` for 2-digit zero-padded display
- Badge distribution (30/25/20/10/10/5) is mocked client-side; real logic will be server-side
- The "opened" state modal (prize reveal) is OUT OF SCOPE — separate frame
- Media asset URLs are time-limited — download in Phase 1 before they expire
