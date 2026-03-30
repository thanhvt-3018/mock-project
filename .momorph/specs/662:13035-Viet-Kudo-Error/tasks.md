# Tasks: Viết Kudo — Error State & Nickname

**Frame**: `662:13035-Viet-Kudo-Error`
**Type**: Enhancement to existing `520:11602-Viet-Kudo`
**Prerequisites**: plan.md, spec.md, design-style.md

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

---

## Phase 1: Foundation (Hook Updates)

**Purpose**: Update useWriteKudo state and validation — BLOCKS all UI changes

### Tests First

- [x] T001 Update tests for useWriteKudo in `src/hooks/__tests__/useWriteKudo.test.ts` — add test: `nickname` initial state is empty string, add test: `setNickname` updates nickname, add test: `formError` initial state is empty string, add test: validate sets `formError` to "Bạn cần điền đủ Người nhận, Lời nhắn gửi và Hashtag để gửi Kudos!" when required fields missing, add test: validate includes nickname check when isAnonymous=true and nickname empty, remove test: title validation (DanhHieuField being removed), add test: reset clears nickname and formError

### Implementation

- [x] T002 Update useWriteKudo hook in `src/hooks/useWriteKudo.ts` — add `nickname: string` and `formError: string` to state. Add actions: SET_NICKNAME, SET_FORM_ERROR. Remove title from required validation. Update validate(): if missing required fields → set formError to "Bạn cần điền đủ Người nhận, Lời nhắn gửi và Hashtag để gửi Kudos!" and return false. Add: if isAnonymous && !nickname.trim() → include in validation failure. Add `setNickname` and `clearFormError` dispatchers. Update reset to clear nickname + formError

**Checkpoint**: Hook has nickname, formError, updated validation — no title requirement

---

## Phase 2: US2 — Character Counter (Priority: P1)

**Goal**: Show "X/1.000" character counter below editor

### Tests First

- [x] T003 [P] [US2] Update tests for KudoEditor in `src/components/kudos/write/__tests__/KudoEditor.test.tsx` — add test: renders character counter "0/1.000" when content is empty, add test: counter shows correct count for non-empty content (pass `charCount` prop), add test: counter is right-aligned next to helper text, add test: counter shows red color (#CF1322) when at or near limit (≥950)

### Implementation

- [x] T004 [US2] Update KudoEditor in `src/components/kudos/write/KudoEditor.tsx` — add `charCount` prop (number). Modify the helper text row: change from single `<p>` to flex row (`flex justify-between items-center`). Left: existing helper text. Right: `<span>` with "{charCount}/1.000" format (dot thousand separator). Style: text-base font-bold text-[#999] by default, text-[#CF1322] when charCount >= 950. Font: Montserrat

**Checkpoint**: Editor shows live character counter

---

## Phase 3: US3 — Anonymous Nickname Field (Priority: P1)

**Goal**: Show nickname input when anonymous checkbox is checked

### Tests First

- [x] T005 [P] [US3] Write tests for NicknameField in `src/components/kudos/write/__tests__/NicknameField.test.tsx` — renders label "Nickname ẩn danh" with red asterisk, renders text input, calls onChange when typing, shows error state (red border) when error prop is set, accepts and displays value prop

### Implementation

- [x] T006 [US3] Create NicknameField in `src/components/kudos/write/NicknameField.tsx` — "use client". Props: value, onChange, error. Layout: flex items-center gap-4 (same pattern as RecipientField/DanhHieuField). Label: "Nickname ẩn danh" (22px/700 #00101A) + "*" (16px/700 #CF1322). Input: flex-1 h-14 border border-[#998C5F] rounded-lg bg-white p-4 px-6 text-base font-bold text-[#00101A]. Error: border-[#CF1322]. Focus: ring-2 ring-[#FFEA9E]. Responsive: label stacked above input on mobile

**Checkpoint**: NicknameField component renders independently

---

## Phase 4: US1 — Form Validation Error Message + Modal Integration (Priority: P1)

**Goal**: Wire everything into modal — remove DanhHieuField, add error message, nickname field, always-enabled Gửi

### Tests First

- [x] T007 [US1] Update tests for WriteKudoModal in `src/components/kudos/write/__tests__/WriteKudoModal.test.tsx` — remove test: DanhHieuField renders. Add test: "Gửi" button is always enabled (not disabled). Add test: clicking "Gửi" with empty required fields shows error message "Bạn cần điền đủ Người nhận, Lời nhắn gửi và Hashtag để gửi Kudos!". Add test: error message has `aria-live="assertive"`. Add test: NicknameField appears when anonymous checkbox is checked. Add test: NicknameField disappears when anonymous checkbox is unchecked. Add test: character counter displays in editor area

### Implementation

- [x] T008 [US1] Update WriteKudoModal in `src/components/kudos/write/WriteKudoModal.tsx` — (1) Remove DanhHieuField import and render. (2) Remove title from isFormValid check. (3) Make "Gửi" button always enabled (remove disabled prop). (4) On "Gửi" click: call validate(), if false → show formError (don't submit), if true → call onSubmit. (5) Add error message region above action bar: `{formError && <p className="text-base font-bold leading-6 tracking-[0.15px] text-[#CF1322] font-[family-name:var(--font-montserrat)]" aria-live="assertive" role="alert">{formError}</p>}`. (6) After AnonymousToggle, conditionally render NicknameField when isAnonymous is true — pass nickname value/onChange/error from useWriteKudo. (7) Pass charCount to KudoEditor — compute by stripping HTML from content: `content.replace(/<[^>]*>/g, '').length`. (8) Remove setTitle from hook usage since DanhHieuField is gone

**Checkpoint**: Full error state works — submit with missing fields shows red message, nickname field shows/hides, counter visible

---

## Phase 5: Polish & Validation

- [x] T009 Run full test suite `npx vitest run` — verify all updated and new tests pass alongside existing tests
- [ ] T010 Run build `npx next build` — verify no type errors, no lint errors
- [ ] T011 Visual verification — start dev server, navigate to /kudos, open write kudo modal, verify: no DanhHieuField, character counter visible, check anonymous → nickname field appears, click Gửi with empty fields → error message appears in red, fill all fields → error clears → submit works

**Checkpoint**: Enhancement complete and validated

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Foundation)**: No dependencies — start immediately, BLOCKS Phases 2–4
- **Phase 2 (US2)**: Depends on Phase 1 (hook changes)
- **Phase 3 (US3)**: Depends on Phase 1 (hook has nickname state). Can run in PARALLEL with Phase 2
- **Phase 4 (US1)**: Depends on Phases 1, 2, and 3 (all components ready to wire)
- **Phase 5 (Polish)**: Depends on ALL prior phases

### Parallel Opportunities

- **Phase 2 + Phase 3**: T003+T005 tests in parallel; T004+T006 implementations in parallel (different files)
- Both feed into Phase 4 which wires everything together

---

## Implementation Strategy

### Recommended Order

1. Phase 1: Hook updates (T001–T002) — must complete first
2. Phase 2 + Phase 3 in parallel (T003–T006) — independent components
3. Phase 4: Modal integration (T007–T008) — wires everything together
4. Phase 5: Validation (T009–T011)

### Total: 11 tasks
- US1 (Error message + integration): 2 tasks
- US2 (Character counter): 2 tasks
- US3 (Nickname field): 2 tasks
- Foundation: 2 tasks
- Polish: 3 tasks
