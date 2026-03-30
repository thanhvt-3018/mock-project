# Tasks: Viết Kudo

**Frame**: `520:11602-Viet-Kudo`
**Prerequisites**: plan.md, spec.md, design-style.md

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1–US7)

---

## Phase 1: Setup (Dependencies & Icons)

**Purpose**: Install Tiptap, create icon components, extend types, create directory structure

- [x] T001 Install Tiptap dependencies: `yarn add @tiptap/react @tiptap/starter-kit @tiptap/extension-link`
- [x] T002 Create directory structure: `src/components/kudos/write/` and `src/components/kudos/write/__tests__/`
- [x] T003 [P] Create SendIcon component (24×24, arrow/paper-plane, `className` prop, `aria-hidden="true"`) in `src/components/ui/icons/SendIcon.tsx`
- [x] T004 [P] Create BoldIcon component (24×24, "B" letter, `className` prop, `aria-hidden="true"`) in `src/components/ui/icons/BoldIcon.tsx`
- [x] T005 [P] Create ItalicIcon component (24×24, "I" letter, `className` prop, `aria-hidden="true"`) in `src/components/ui/icons/ItalicIcon.tsx`
- [x] T006 [P] Create StrikethroughIcon component (24×24, "S" with line-through, `className` prop, `aria-hidden="true"`) in `src/components/ui/icons/StrikethroughIcon.tsx`
- [x] T007 [P] Create ListOrderedIcon component (24×24, numbered list, `className` prop, `aria-hidden="true"`) in `src/components/ui/icons/ListOrderedIcon.tsx`
- [x] T008 [P] Create QuoteIcon component (24×24, blockquote marks, `className` prop, `aria-hidden="true"`) in `src/components/ui/icons/QuoteIcon.tsx`
- [x] T009 Add `WriteKudoFormData` and `WriteKudoPayload` types to `src/types/kudos.ts` — fields: recipient (UserInfo | null), title (string), content (string — HTML), hashtags (string[]), images (File[] with preview URLs), isAnonymous (boolean)
- [x] T010 Add mock data for write kudo: `mockSearchUsers` (filtered user list), `mockAvailableHashtags` (predefined tags) in `src/data/mock-kudos.ts`

---

## Phase 2: Foundation (Modal Shell + Form State Hook)

**Purpose**: Modal container and form state management — BLOCKS all user story work

**⚠️ CRITICAL**: Complete before any US phase

### Tests First

- [x] T011 [P] Write tests for WriteKudoModal in `src/components/kudos/write/__tests__/WriteKudoModal.test.tsx` — renders when isOpen=true, hidden when false, renders title "Gửi lời cám ơn và ghi nhận đến đồng đội", closes on Escape key, closes on overlay click, renders Hủy and Gửi buttons, Gửi disabled initially, has role="dialog" and aria-modal="true"
- [x] T012 [P] Write tests for useWriteKudo hook in `src/hooks/__tests__/useWriteKudo.test.ts` — initial state has all fields empty/null, setRecipient updates recipient, setTitle updates title, setContent updates content, addHashtag adds to array, removeHashtag removes from array, addHashtag rejects when 5 already, addImage adds file with preview URL, removeImage removes by index, toggleAnonymous flips boolean, validate returns errors for empty required fields, validate returns no errors when all required filled, reset clears all state

### Implementation

- [x] T013 Implement useWriteKudo hook in `src/hooks/useWriteKudo.ts` — useReducer with typed actions: SET_RECIPIENT, SET_TITLE, SET_CONTENT, ADD_HASHTAG, REMOVE_HASHTAG, ADD_IMAGE, REMOVE_IMAGE, TOGGLE_ANONYMOUS, SET_ERRORS, SET_SUBMITTING, RESET. Validate function checks: recipient not null, title not empty, content not empty (strip HTML tags to check), hashtags.length >= 1. Returns state + all action dispatchers + validate + reset
- [x] T014 Implement WriteKudoModal shell in `src/components/kudos/write/WriteKudoModal.tsx` — "use client", React Portal to document.body. Props: isOpen, onClose, onSubmit. Fixed overlay (inset-0 z-50 bg-[rgba(0,16,26,0.8)]). Modal container: w-[752px] max-h-[90vh] overflow-y-auto p-10 flex flex-col gap-8 rounded-3xl bg-[#FFF8E1] centered. Title: "Gửi lời cám ơn và ghi nhận đến đồng đội" (32px/700 text-center #00101A). Escape key closes. Click overlay closes. Focus trap. role="dialog" aria-modal="true". Renders children slots for form fields (placeholder divs initially). Action bar: Hủy button (border #998C5F, rounded, bg rgba(255,234,158,0.1), CloseIcon + "Hủy") + Gửi button (flex-1 h-[60px] bg-[#FFEA9E] rounded-lg, SendIcon + "Gửi", disabled when form invalid)

**Checkpoint**: Modal opens/closes, form state works, shell renders

---

## Phase 3: US1 + US7 — Core Form Fields (Priority: P1) 🎯 MVP

**Goal**: Recipient field (simple input) + Danh hiệu field + Submit/Cancel with validation

**Independent Test**: Open modal → fill recipient + danh hiệu + (hardcoded content + hashtag) → Gửi enabled → click Gửi → onSubmit called → modal closes

### Tests First

- [x] T015 [P] [US7] Write tests for DanhHieuField in `src/components/kudos/write/__tests__/DanhHieuField.test.tsx` — renders label "Danh hiệu" with red asterisk, renders input with placeholder "Dành tặng một danh hiệu cho đồng đội", renders helper text "Ví dụ: Người truyền động lực cho tôi...", calls onChange when typing, shows error state (red border) when error prop is set
- [x] T016 [P] [US1] Write tests for RecipientField (simple version) in `src/components/kudos/write/__tests__/RecipientField.test.tsx` — renders label "Người nhận" with red asterisk, renders input with placeholder "Tìm kiếm", renders dropdown chevron icon, calls onChange when typing, shows error state when error prop is set

### Implementation

- [x] T017 [P] [US7] Implement DanhHieuField in `src/components/kudos/write/DanhHieuField.tsx` — "use client". Props: value, onChange, error. Layout: flex items-center gap-4 (label left, input right per design). Label: "Danh hiệu" (22px/700 #00101A) + "*" (16px/700 #CF1322). Input: 514px w, h-14, border #998C5F, rounded-lg, bg white, p-4 px-6, placeholder "Dành tặng một danh hiệu cho đồng đội" (16px/700 #999). Helper text below: 2-line hint (16px/700 #999). Error: red border when error prop truthy
- [x] T018 [P] [US1] Implement RecipientField (simple version) in `src/components/kudos/write/RecipientField.tsx` — "use client". Props: value, onChange, error. Same layout as DanhHieuField. Label: "Người nhận" (22px/700) + "*". Input: 514px, h-14, border #998C5F, rounded-lg, placeholder "Tìm kiếm", ChevronDownIcon (24×24) on right side. Error: red border
- [x] T019 [US1] Wire DanhHieuField and RecipientField into WriteKudoModal in `src/components/kudos/write/WriteKudoModal.tsx` — connect to useWriteKudo state, pass value/onChange/error, Gửi button calls validate then onSubmit, Hủy calls onClose + reset

**Checkpoint**: US1+US7 — Core form renders, validation works, submit/cancel functional

---

## Phase 4: US3 — Rich Text Editor (Priority: P1)

**Goal**: Tiptap-based editor with formatting toolbar

**Independent Test**: Open modal → click Bold button → type text → text is bold → click Link → enter URL → link inserted

### Tests First

- [x] T020 [P] [US3] Write tests for EditorToolbar in `src/components/kudos/write/__tests__/EditorToolbar.test.tsx` — renders 6 toolbar buttons (Bold, Italic, Strikethrough, List, Link, Quote), each button calls its respective toggle callback, active button has visual active state, renders "Tiêu chuẩn cộng đồng" link
- [x] T021 [P] [US3] Write tests for KudoEditor in `src/components/kudos/write/__tests__/KudoEditor.test.tsx` — renders editor area with placeholder text, renders toolbar above editor, calls onChange when content changes, toolbar and editor share combined border (rounded-t-lg toolbar, rounded-b-lg editor), renders helper text below "Bạn có thể..."

### Implementation

- [x] T022 [US3] Implement EditorToolbar in `src/components/kudos/write/EditorToolbar.tsx` — "use client". Props: editor (Tiptap Editor instance). 6 buttons: Bold (BoldIcon), Italic (ItalicIcon), Strikethrough (StrikethroughIcon), OrderedList (ListOrderedIcon), Link (LinkIcon), Blockquote (QuoteIcon). Each ~48×48, border #998C5F dividers. Active state: bg-[#00101A]/10 or similar. "Tiêu chuẩn cộng đồng" link right-aligned (gold color). Combined top border with rounded-t-lg
- [x] T023 [US3] Implement KudoEditor in `src/components/kudos/write/KudoEditor.tsx` — "use client". Props: content, onChange. Uses `useEditor` from @tiptap/react with StarterKit + Link extension. EditorContent from Tiptap. Wrapper: border #998C5F, rounded-b-lg, bg white, min-h-[200px], p-4. Placeholder: "Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!". Composes EditorToolbar on top. Helper text below: 'Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác' (16px #999)
- [x] T024 [US3] Wire KudoEditor into WriteKudoModal in `src/components/kudos/write/WriteKudoModal.tsx` — connect to useWriteKudo content state

**Checkpoint**: US3 — Rich text editor with all 6 formatting options works

---

## Phase 5: US4 — Hashtag Selection (Priority: P1)

**Goal**: Add/remove hashtag chips, max 5, required validation

**Independent Test**: Click "+ Hashtag" → select from dropdown → chip appears → click "x" on chip → removed → max 5 enforced

### Tests First

- [x] T025 [P] [US4] Write tests for HashtagField in `src/components/kudos/write/__tests__/HashtagField.test.tsx` — renders label "Hashtag" with red asterisk, renders "+ Hashtag" add button with "Tối đa 5" note, clicking add button opens dropdown/popover with available hashtags, selecting hashtag adds chip, chip has "x" button to remove, max 5 chips enforced (add button hidden at 5), shows error when error prop set

### Implementation

- [x] T026 [US4] Implement HashtagField in `src/components/kudos/write/HashtagField.tsx` — "use client". Props: hashtags (string[]), availableHashtags (string[]), onAdd, onRemove, error. Layout: flex-row gap-4. Label: "Hashtag" (22px/700) + "*". Add button: "+ Hashtag" + "Tối đa 5" (border pill, hidden when 5 reached). Dropdown: absolute positioned list of available hashtags. Chips: pill shape (rounded-full), border #998C5F, text + "x" close button, gap-2
- [x] T027 [US4] Wire HashtagField into WriteKudoModal in `src/components/kudos/write/WriteKudoModal.tsx` — connect to useWriteKudo hashtag state, pass mockAvailableHashtags

**Checkpoint**: US4 — Hashtag add/remove with max 5 and validation

---

## Phase 6: US5 — Image Attachment (Priority: P2)

**Goal**: Upload images, show thumbnails, delete, max 5

**Independent Test**: Click "+ Image" → select file → 80×80 thumbnail appears → red "x" to delete → max 5 enforced

### Tests First

- [x] T028 [P] [US5] Write tests for ImageAttachment in `src/components/kudos/write/__tests__/ImageAttachment.test.tsx` — renders "Image" label, renders "+ Image" add button with "Tối đa 5", clicking add opens file input, after file selected shows 80×80 thumbnail, thumbnail has red "x" delete button, clicking delete removes image, add button hidden when 5 images

### Implementation

- [x] T029 [US5] Implement ImageAttachment in `src/components/kudos/write/ImageAttachment.tsx` — "use client". Props: images ({ file: File, previewUrl: string }[]), onAdd, onRemove. Layout: flex-row gap-4 items-center. Label: "Image" (22px/700 #00101A). Thumbnails: 80×80, rounded-[18px], border #998C5F, object-cover, relative. Delete button: absolute top-right, red circle (bg #D4271D, 16×16) with white "x". Add button: "+ Image" + "Tối đa 5", hidden when 5. Hidden file input (accept="image/*"), triggered by add button click. On file select: create URL.createObjectURL for preview
- [x] T030 [US5] Wire ImageAttachment into WriteKudoModal in `src/components/kudos/write/WriteKudoModal.tsx` — connect to useWriteKudo image state

**Checkpoint**: US5 — Image attachment with preview and delete

---

## Phase 7: US6 — Anonymous Toggle (Priority: P2)

**Goal**: Checkbox to send anonymously

**Independent Test**: Check the box → anonymous mode enabled → uncheck → disabled

### Tests First

- [x] T031 [P] [US6] Write tests for AnonymousToggle in `src/components/kudos/write/__tests__/AnonymousToggle.test.tsx` — renders checkbox unchecked by default, renders label "Gửi lời cám ơn và ghi nhận ẩn danh", clicking toggles checked state, calls onChange with new value

### Implementation

- [x] T032 [US6] Implement AnonymousToggle in `src/components/kudos/write/AnonymousToggle.tsx` — "use client". Props: checked, onChange. Layout: flex-row gap-4 items-center, h-7. Checkbox: native input type="checkbox" styled. Label: "Gửi lời cám ơn và ghi nhận ẩn danh" (16px, #999)
- [x] T033 [US6] Wire AnonymousToggle into WriteKudoModal in `src/components/kudos/write/WriteKudoModal.tsx` — connect to useWriteKudo isAnonymous state

**Checkpoint**: US6 — Anonymous toggle works

---

## Phase 8: US2 — Recipient Search Autocomplete (Priority: P1)

**Goal**: Upgrade recipient field with autocomplete dropdown using mock data

**Independent Test**: Type in recipient field → filtered suggestions appear → click suggestion → recipient selected → field shows name

### Tests First

- [x] T034 [P] [US2] Write additional tests for RecipientField autocomplete in `src/components/kudos/write/__tests__/RecipientField.test.tsx` — typing filters mockSearchUsers, dropdown shows filtered results, clicking a result selects it and closes dropdown, selected user shows in field, clearing input resets selection, dropdown closes on blur/escape

### Implementation

- [x] T035 [US2] Upgrade RecipientField to autocomplete in `src/components/kudos/write/RecipientField.tsx` — add state: searchQuery, showDropdown, filteredUsers. On input change: filter mockSearchUsers by name. Dropdown: absolute below input, bg white, border #998C5F, rounded-lg, max-h-[200px] overflow-y-auto, z-10. Each option: flex items-center gap-2, avatar (32×32 rounded-full) + name + department. Click selects user, clears query, closes dropdown. Close on blur (with timeout for click) and Escape

**Checkpoint**: US2 — Full recipient autocomplete with mock data

---

## Phase 9: Polish & Integration

**Purpose**: Wire modal into page, responsive, accessibility, final validation

- [x] T036 [P] Update KudosInputBar to trigger WriteKudoModal open in `src/components/kudos/KudosInputBar.tsx` — make it a "use client" component, add onClick prop or internal state
- [x] T037 [P] Update KudosPage to render WriteKudoModal in `src/app/kudos/page.tsx` — add useState for isWriteModalOpen, pass to KudosInputBar onClick and WriteKudoModal isOpen/onClose. Mock onSubmit logs data to console
- [x] T038 Add responsive styles to WriteKudoModal — mobile: w-[calc(100vw-32px)] p-6 gap-6, title 24px, labels 18px stacked above inputs, inputs w-full, image thumbnails 64×64, action buttons stacked vertically full-width. Tablet: w-[680px] p-8
- [x] T039 Add accessibility improvements — aria-label on all form fields, aria-describedby for helper text, aria-invalid on error fields, focus-visible outlines on all interactive elements, screen reader announcements for form errors
- [x] T040 Run full test suite `npx vitest run` — verify all new tests pass alongside existing 205 tests
- [x] T041 Run build `npx next build` — verify no type errors, no lint errors, /kudos route still generates
- [x] T042 Visual verification — start dev server, navigate to /kudos, click compose input bar, verify modal opens, fill all fields, check visual match against Figma frame image

**Checkpoint**: Viết Kudo feature complete and validated

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundation)**: Depends on T001 (Tiptap installed), T002 (directories), T009 (types) — BLOCKS all US phases
- **Phase 3 (US1+US7)**: Depends on Phase 2 (modal shell + hook)
- **Phase 4 (US3)**: Depends on Phase 2 + T001 (Tiptap). Can run in parallel with Phase 3 if modal shell is done
- **Phase 5 (US4)**: Depends on Phase 2. Independent of Phase 3/4
- **Phase 6 (US5)**: Depends on Phase 2. Independent of Phase 3/4/5
- **Phase 7 (US6)**: Depends on Phase 2. Independent of others
- **Phase 8 (US2)**: Depends on T018 (RecipientField exists)
- **Phase 9 (Polish)**: Depends on ALL prior phases

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD)
- Component implementation after tests
- Wiring into modal after component is tested

### Parallel Opportunities

- **Phase 1**: T003–T008 ALL in parallel (6 icon components)
- **Phase 2**: T011 + T012 in parallel (test files); T013 + T014 after
- **Phase 3**: T015 + T016 in parallel; T017 + T018 in parallel
- **Phases 4–7**: Can run in parallel after Phase 2 (independent form sections)
- **Phase 9**: T036 + T037 in parallel

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (setup + modal shell)
2. Complete Phase 3 (US1+US7 — basic form with recipient + danh hiệu)
3. **STOP and VALIDATE**: Modal opens, fields render, submit/cancel work
4. Continue Phase 4 (rich text editor) — biggest complexity
5. Continue Phase 5 (hashtags) — required field
6. **STOP and VALIDATE**: All required fields work with validation
7. Continue Phases 6–8 (optional/enhancement)
8. Phase 9 (polish)

### Incremental Delivery

1. Setup + Foundation (T001–T014) → Validate shell
2. US1+US7: Core form (T015–T019) → Validate
3. US3: Editor (T020–T024) → Validate
4. US4: Hashtags (T025–T027) → Validate
5. US5: Images (T028–T030) → Validate
6. US6: Anonymous (T031–T033) → Validate
7. US2: Autocomplete (T034–T035) → Validate
8. Polish (T036–T042) → Final validation

---

## Notes

- Tiptap must be rendered in "use client" components only — SSR will fail without it
- The modal background is **cream (#FFF8E1)**, NOT the dark page theme — all text dark (#00101A)
- Toolbar + textarea share a combined border: toolbar `rounded-t-lg`, textarea `rounded-b-lg`
- The `@` mention feature (FR5) is deferred — add `@tiptap/extension-mention` in a follow-up
- Image upload is client-side preview only (URL.createObjectURL) — no server upload endpoint yet
- TDD is mandatory per constitution — all test tasks precede implementation
- Existing tests: 205 passing. New tests must not break them
