# Tasks: View Kudo Detail

**Frame**: `520:18779-View-Kudo`
**Prerequisites**: plan.md, spec.md, design-style.md

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

---

## Phase 1: Foundation (ViewKudoModal Component)

**Purpose**: Create the full detail modal component — BLOCKS integration work

### Tests First

- [x] T001 Write tests for ViewKudoModal in `src/components/kudos/__tests__/ViewKudoModal.test.tsx` — renders when isOpen=true with mock KudoPost data, hidden when isOpen=false, renders sender name + avatar + department, renders receiver name + avatar + department, renders send arrow icon between sender and receiver, renders category badge pill (e.g. "IDOL GIỚI TRẺ"), renders formatted timestamp, renders title in uppercase, renders full content text in white card, renders image thumbnails (80×80), renders hashtags in gold, renders HeartButton with count, renders CopyLinkButton, renders "Đóng" close button, closes on "Đóng" click (calls onClose), closes on Escape key, closes on overlay click, has role="dialog" and aria-modal="true"

### Implementation

- [x] T002 Implement ViewKudoModal in `src/components/kudos/ViewKudoModal.tsx` — "use client", React Portal to document.body. Props: isOpen (boolean), onClose (() => void), kudoPost (KudoPost). Layout:

  **Overlay**: fixed inset-0 z-50 bg-[rgba(0,16,26,0.8)], click closes modal.

  **Modal container**: w-[752px] max-h-[90vh] overflow-y-auto p-10 flex flex-col gap-6 rounded-3xl centered, bg gradient or dark semi-transparent (rgba(11,18,24,0.95)).

  **Sender→Receiver section**: flex items-start justify-center gap-4. Each person: avatar (60×60 rounded-full, Image component), name (16px/700 white), department code (14px/500 white/70), category badge (12px/700 white on bg-[#CF1322] rounded-full px-2 py-0.5). ArrowUpRightIcon (or SendIcon) centered between sender and receiver.

  **Timestamp**: text-base font-medium text-[#999], format "HH:mm - MM/DD/YYYY" using existing `formatTimestamp` from KudoPost.

  **Title**: text-base font-bold uppercase text-center text-white tracking-[0.5px].

  **Content card**: bg-white rounded-xl p-8 max-h-[500px] overflow-y-auto. Content rendered as `dangerouslySetInnerHTML` (rich text HTML from KudoPost.content). Text: text-xl leading-8 text-[#00101A] text-justify.

  **Image thumbnails**: flex gap-2. Each image: 80×80, rounded-xl, object-cover. Map over kudoPost.media (filter type=image). Use `<img>` with eslint-disable for no-img-element.

  **Hashtags**: flex flex-wrap gap-1. Each hashtag: text-base font-bold text-[#FFEA9E].

  **Action bar**: flex justify-between items-center pt-4 border-t border-[#2E3940]. Left: HeartButton (pass kudoId, initialCount=kudoPost.heartCount, initialIsHearted=kudoPost.isHearted). Right: flex items-center gap-6 — CopyLinkButton (kudoId) + "Đóng" button (text-base font-bold text-white cursor-pointer, onClick=onClose).

  **Keyboard**: Escape closes modal. Focus trap same pattern as WriteKudoModal.

  **Responsive**: max-md:w-[calc(100vw-32px)] max-md:p-6, content card max-md:p-4 max-md:text-base max-md:max-h-[300px], avatars max-md:w-12 max-md:h-12, thumbnails max-md:w-16 max-md:h-16.

**Checkpoint**: ViewKudoModal renders complete detail view independently

---

## Phase 2: US1 — View Kudo Detail (Priority: P1) 🎯 MVP

**Goal**: User can click on a Kudo in the feed to see full detail

### Tests First

- [x] T003 [P] [US1] Write tests for ViewKudoModal integration in HighlightKudoCard in `src/components/kudos/__tests__/HighlightKudoCard.test.tsx` — add test: "Xem chi tiết" click opens ViewKudoModal (check for role="dialog"), add test: clicking Đóng inside modal closes it

### Implementation

- [x] T004 [US1] Add ViewKudoModal state to HighlightKudos in `src/components/kudos/HighlightKudos.tsx` — add useState<KudoPost | null> for selectedKudo. Pass onViewDetail callback to HighlightKudoCard. Render ViewKudoModal with isOpen={!!selectedKudo}, kudoPost={selectedKudo}, onClose={() => setSelectedKudo(null)}

- [x] T005 [US1] Update HighlightKudoCard to accept onViewDetail callback in `src/components/kudos/HighlightKudoCard.tsx` — add `onViewDetail?: (kudo: HighlightKudo) => void` prop. Wire "Xem chi tiết" link click to call `onViewDetail(kudo)`. Import `KudoPost` type or adapt `HighlightKudo` → `KudoPost` mapping

- [x] T006 [US1] Add ViewKudoModal state to AllKudosSection in `src/components/kudos/AllKudosSection.tsx` — make it "use client". Add useState<KudoPost | null>. Pass onViewDetail to KudosFeed → KudoPost. Render ViewKudoModal

- [x] T007 [US1] Update KudoPost component to accept onViewDetail callback in `src/components/kudos/KudoPost.tsx` — add `onViewDetail?: (kudo: KudoPost) => void` prop. Add click handler on the post article (or a "Xem chi tiết" link). Pass callback through from KudosFeed

- [x] T008 [US1] Update KudosFeed to pass onViewDetail through in `src/components/kudos/KudosFeed.tsx` — add `onViewDetail?: (kudo: KudoPost) => void` prop, pass to each KudoPost

**Checkpoint**: US1 complete — clicking any Kudo opens full detail modal

---

## Phase 3: US2 — Interact with Detail (Priority: P1)

**Goal**: Heart, copy link, and close all work in detail modal

*Note: HeartButton and CopyLinkButton are already implemented and reused in T002. This phase covers testing the interactions work correctly in the modal context.*

- [x] T009 [US2] Write interaction tests in `src/components/kudos/__tests__/ViewKudoModal.test.tsx` — add test: HeartButton toggles heart state in modal, add test: CopyLinkButton is present and clickable, add test: "Đóng" button calls onClose

**Checkpoint**: US2 complete — all interactions work in modal

---

## Phase 4: Polish & Validation

- [x] T010 [P] Add missing type adaptation — ensure `HighlightKudo` can be mapped to `KudoPost` for ViewKudoModal props (add helper function or type intersection if needed) in `src/types/kudos.ts` or inline in HighlightKudos
- [x] T011 Run full test suite `npx vitest run` — verify all new tests pass alongside existing 273 tests
- [x] T012 Run build `npx next build` — verify no type errors, no lint errors
- [x] T013 Visual verification — start dev server, navigate to /kudos, click "Xem chi tiết" on a highlight card → modal opens with dark theme, sender/receiver/content/images/hashtags all visible, heart/copy/close work, click Đóng → modal closes. Also click a feed post → same modal opens

**Checkpoint**: View Kudo Detail feature complete and validated

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Foundation)**: No dependencies — start immediately
- **Phase 2 (US1)**: Depends on T002 (ViewKudoModal exists)
- **Phase 3 (US2)**: Depends on T002 (interactions already built in)
- **Phase 4 (Polish)**: Depends on ALL prior phases

### Parallel Opportunities

- **Phase 1**: T001 (test) then T002 (impl) — sequential
- **Phase 2**: T003 can start as soon as T002 is done. T004–T008 are sequential (parent→child wiring)
- **Phase 3**: T009 can run after T002

---

## Implementation Strategy

### MVP First

1. Phase 1 (T001–T002) — Build the modal component
2. Phase 2 (T003–T008) — Wire into feed
3. **STOP and VALIDATE**: Modal opens from both highlight cards and feed posts
4. Phase 3 (T009) — Verify interactions
5. Phase 4 (T010–T013) — Polish and validate

### Total: 13 tasks
- Foundation: 2 tasks
- US1 (View detail): 6 tasks
- US2 (Interactions): 1 task
- Polish: 4 tasks
