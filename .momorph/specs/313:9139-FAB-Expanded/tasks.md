# Tasks: FAB Expanded State

**Frame**: `313:9139-FAB-Expanded`
**Prerequisites**: plan.md, spec.md, design-style.md

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

---

## Phase 1: Foundation (Toggle + Expanded UI)

**Purpose**: Add toggle state and expanded menu to existing WidgetButton

### Tests First

- [x] T001 Write tests for WidgetButton expanded state in `src/components/homepage/__tests__/WidgetButton.test.tsx` — renders collapsed state by default (pencil + SAA icon pill), clicking collapsed button expands to show "Thể lệ" and "Viết KUDOS" action buttons + red close button, clicking close button returns to collapsed state, expanded state hides the collapsed pill, "Thể lệ" button has SAAMiniIcon + text, "Viết KUDOS" button has PencilIcon + text, clicking outside the FAB area closes expanded menu, pressing Escape closes expanded menu

### Implementation

- [x] T002 Update WidgetButton in `src/components/homepage/WidgetButton.tsx` — add `useState<boolean>(false)` for `isExpanded`. Add `onWriteKudo?: () => void` prop. Add `useRef<HTMLDivElement>` for container + click-outside detection (useEffect mousedown listener). Add Escape key handler. Collapsed state (isExpanded=false): current pill button, onClick sets isExpanded=true. Expanded state (isExpanded=true): container `fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3`. Three items: (1) "Thể lệ" button h-16 px-5 py-4 bg-[#FFEA9E] rounded-xl flex items-center gap-2 text-base font-bold text-[#00101A] shadow-[0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287] hover:brightness-105, SAAMiniIcon + "Thể lệ", onClick router.push('/awards-information') + close. (2) "Viết KUDOS" button same styling, PencilIcon + "Viết KUDOS", onClick calls onWriteKudo or router.push('/kudos') + close. (3) Close button w-14 h-14 bg-[#D4271D] rounded-full flex items-center justify-center shadow-md hover:bg-[#B91C15], CloseIcon w-6 h-6 text-white, onClick sets isExpanded=false

**Checkpoint**: WidgetButton toggles between collapsed pill and expanded menu

---

## Phase 2: US2 — Wire Actions (Priority: P1)

**Goal**: "Viết KUDOS" opens WriteKudoModal on /kudos page

- [x] T003 [US2] Update KudosPage to pass onWriteKudo to WidgetButton in `src/app/kudos/page.tsx` — pass `onWriteKudo` prop to `<WidgetButton />` that opens the WriteKudoModal (connect to WriteKudoProvider state)

**Checkpoint**: "Viết KUDOS" from FAB opens the write modal on /kudos

---

## Phase 3: Polish & Validation

- [x] T004 Run full test suite `npx vitest run` — verify all new tests pass alongside existing 306 tests
- [x] T005 Run build `npx next build` — verify no type errors, no lint errors
- [x] T006 Visual verification — start dev server, on any page click FAB pill → expanded menu appears with "Thể lệ" + "Viết KUDOS" + red close. Click "Thể lệ" → navigates to /awards-information. On /kudos click "Viết KUDOS" → WriteKudoModal opens. Click × → collapses. Click outside → collapses

**Checkpoint**: FAB Expanded feature complete and validated

---

## Dependencies & Execution Order

- **Phase 1**: No dependencies — start immediately
- **Phase 2**: Depends on T002 (WidgetButton updated)
- **Phase 3**: Depends on ALL prior phases

---

## Implementation Strategy

### Total: 6 tasks
- Foundation: 2 tasks (test + impl)
- US2 (Wire actions): 1 task
- Polish: 3 tasks

### MVP: Phase 1 + 2 (toggle works + actions wired)
