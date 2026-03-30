# Tasks: Addlink Box

**Frame**: `1002:12917-Addlink-Box`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4)

---

## Phase 1: Setup

**Purpose**: Project dependencies and shared types

- [x] T001 Install zod dependency if not already present | package.json
- [x] T002 Add Montserrat font import to project layout | src/app/layout.tsx
- [x] T003 Create LinkData type and AddLinkDialogProps interface | src/types/link.ts

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Validation schemas and icon components required by ALL user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Create Zod validation schema for link text field (required, 1-100 chars, no whitespace-only) | src/types/link.ts
- [x] T005 Create Zod validation schema for link URL field (required, 5-2048 chars, http/https format) | src/types/link.ts
- [x] T006 Write unit tests for text validation schema: empty, whitespace-only, valid, boundary 100/101 chars | src/types/__tests__/link.test.ts
- [x] T007 Write unit tests for URL validation schema: empty, invalid format, valid http, valid https, boundary 5/4 chars, boundary 2048/2049 chars | src/types/__tests__/link.test.ts
- [x] T008 [P] Create CloseIcon component (24x24, color #00101A) | src/components/ui/icons/CloseIcon.tsx
- [x] T009 [P] Create LinkIcon component (24x24, color #00101A) | src/components/ui/icons/LinkIcon.tsx
- [x] T010 [P] Create FormField component: label + input + error message slot, flex-row layout with gap-4 | src/components/addlink/FormField.tsx

**Checkpoint**: Foundation ready — validation tested, shared components built

---

## Phase 3: User Story 1 — Add a Valid Link (Priority: P1) 🎯 MVP

**Goal**: User can enter text and URL, click Save, and have the link data returned via callback

**Independent Test**: Open dialog → enter "Click here" + "https://example.com" → click Save → onSave called with correct data → dialog closes

- [x] T011 [US1] Create AddLinkDialog component skeleton: dialog container with backdrop, title, two FormField instances, button group | src/components/addlink/AddLinkDialog.tsx
- [x] T012 [US1] Apply exact Tailwind styles from design-style.md: dialog bg #FFF8E1, rounded-3xl, p-10, flex-col gap-8; title Montserrat 32px bold; input border #998C5F rounded-lg h-14; cancel button border #998C5F rounded bg-transparent; save button bg-[#FFEA9E] rounded-lg h-[60px] | src/components/addlink/AddLinkDialog.tsx
- [x] T013 [US1] Wire controlled inputs to local state (text, url) with onChange handlers | src/components/addlink/AddLinkDialog.tsx
- [x] T014 [US1] Implement Save handler: validate both fields with Zod schemas → if valid call onSave({text, url}) → set isSubmitting during async call | src/components/addlink/AddLinkDialog.tsx
- [x] T015 [US1] Write integration test: render dialog, fill both fields with valid data, click Save, assert onSave called with correct LinkData, assert dialog triggers close | src/components/addlink/__tests__/AddLinkDialog.test.tsx
- [x] T016 [US1] Write integration test: render dialog, verify all elements visible (title, labels, inputs, buttons) | src/components/addlink/__tests__/AddLinkDialog.test.tsx

**Checkpoint**: User Story 1 complete — users can add a valid link

---

## Phase 4: User Story 2 — Validation Feedback (Priority: P1)

**Goal**: Invalid input shows clear error messages on the corresponding fields

**Independent Test**: Leave fields empty → click Save → both fields show "This field is required." errors

- [x] T017 [US2] Implement blur validation on text input: validate on blur, display error below field | src/components/addlink/AddLinkDialog.tsx
- [x] T018 [US2] Implement blur validation on URL input: validate on blur, display error below field | src/components/addlink/AddLinkDialog.tsx
- [x] T019 [US2] Style error state: red border on invalid input, error text with aria-live="polite" | src/components/addlink/AddLinkDialog.tsx
- [x] T020 [US2] Write test: submit with empty fields → both show "This field is required." | src/components/addlink/__tests__/AddLinkDialog.test.tsx
- [x] T021 [US2] Write test: enter whitespace-only text → shows "Please enter valid text content." | src/components/addlink/__tests__/AddLinkDialog.test.tsx
- [x] T022 [US2] Write test: enter invalid URL → shows "Please enter a valid URL (e.g. https://example.com)." | src/components/addlink/__tests__/AddLinkDialog.test.tsx
- [x] T023 [US2] Write test: enter 101-char text → shows "Text must not exceed 100 characters." | src/components/addlink/__tests__/AddLinkDialog.test.tsx
- [x] T024 [US2] Write test: enter URL < 5 chars → shows "URL must be at least 5 characters." | src/components/addlink/__tests__/AddLinkDialog.test.tsx
- [x] T025 [US2] Write test: enter URL > 2048 chars → shows "URL must not exceed 2048 characters." | src/components/addlink/__tests__/AddLinkDialog.test.tsx

**Checkpoint**: User Story 2 complete — all validation errors display correctly

---

## Phase 5: User Story 3 — Cancel Without Saving (Priority: P2)

**Goal**: Cancel button closes dialog and discards all input

**Independent Test**: Enter data → click Cancel → dialog closes, onSave NOT called

- [x] T026 [US3] Implement Cancel button handler: call onCancel prop, no data saved | src/components/addlink/AddLinkDialog.tsx
- [x] T027 [US3] Write test: enter data in both fields, click Cancel, assert onCancel called, assert onSave NOT called | src/components/addlink/__tests__/AddLinkDialog.test.tsx

**Checkpoint**: User Story 3 complete — cancel discards all changes

---

## Phase 6: User Story 4 — Save Button State Management (Priority: P2)

**Goal**: Save button is disabled when fields are empty/invalid, enabled when both valid, shows loading during submission

**Independent Test**: Open dialog → Save disabled → fill valid data → Save enabled → clear field → Save disabled again

- [x] T028 [US4] Implement Save button disabled state: derive from real-time validation of both fields (disabled when either empty or invalid) | src/components/addlink/AddLinkDialog.tsx
- [x] T029 [US4] Implement loading indicator on Save button during async onSave call, prevent double-click | src/components/addlink/AddLinkDialog.tsx
- [x] T030 [US4] Write test: dialog opens with empty fields → Save button disabled | src/components/addlink/__tests__/AddLinkDialog.test.tsx
- [x] T031 [US4] Write test: fill both fields with valid data → Save button enabled | src/components/addlink/__tests__/AddLinkDialog.test.tsx
- [x] T032 [US4] Write test: fill valid data then clear text → Save button disabled again | src/components/addlink/__tests__/AddLinkDialog.test.tsx
- [x] T033 [US4] Write test: click Save with valid data → loading indicator shown, button disabled during submission | src/components/addlink/__tests__/AddLinkDialog.test.tsx

**Checkpoint**: User Story 4 complete — Save button state management works

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Responsive layout, accessibility, transitions

- [x] T034 [P] Add responsive Tailwind classes: mobile (flex-col fields, full-width buttons, 24px padding, smaller title), tablet/desktop (as designed) | src/components/addlink/AddLinkDialog.tsx
- [x] T035 [P] Implement focus trap using native `<dialog>` element or manual focus management | src/components/addlink/AddLinkDialog.tsx
- [x] T036 [P] Implement ESC key handler to close dialog (equivalent to Cancel) | src/components/addlink/AddLinkDialog.tsx
- [x] T037 [P] Ensure correct tab order: Text Input → URL Input → Cancel → Save | src/components/addlink/AddLinkDialog.tsx
- [x] T038 [P] Associate labels with inputs via htmlFor/id, add aria-live on error messages | src/components/addlink/AddLinkDialog.tsx
- [x] T039 [P] Add CSS transitions: dialog open/close (200ms ease-out), input focus (150ms), button hover (150ms) | src/components/addlink/AddLinkDialog.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundation)**: Depends on Phase 1 (types must exist for schemas)
- **Phase 3 (US1)**: Depends on Phase 2 (needs validation schemas + components)
- **Phase 4 (US2)**: Depends on Phase 3 (needs working dialog to add validation UX)
- **Phase 5 (US3)**: Depends on Phase 3 (needs working dialog for cancel)
- **Phase 6 (US4)**: Depends on Phase 4 (needs validation logic for disable state)
- **Phase 7 (Polish)**: Depends on Phase 6 (all functionality must work first)

### Parallel Opportunities

- **Phase 2**: T008, T009, T010 can all run in parallel (separate files)
- **Phase 5 + Phase 4**: US3 (cancel) can run in parallel with US2 (validation) after US1 is done
- **Phase 7**: All polish tasks (T034-T039) can run in parallel

### Within Each User Story

- Tests MUST be written first (TDD per constitution)
- But for US1 (Phase 3): build skeleton first → then test, since component must exist to test

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (US1 — Add Valid Link)
3. **STOP and VALIDATE**: Dialog opens, accepts input, saves valid data
4. Then proceed to remaining phases

### Incremental Delivery

1. Setup + Foundation → validate schemas work
2. US1 → validate save flow works
3. US2 → validate all error messages display
4. US3 + US4 → validate cancel and button states
5. Polish → validate responsive + accessibility

---

## Notes

- Total tasks: **39**
- Commit after each phase completion
- Run all tests before moving to next phase
- Mark tasks complete as you go: `[x]`
