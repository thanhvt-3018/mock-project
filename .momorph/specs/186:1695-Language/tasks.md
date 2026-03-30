# Tasks: Language Selector

**Frame**: `186:1695-Language`
**Prerequisites**: plan.md, spec.md, design-style.md

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

---

## Phase 1: Setup (Assets)

**Purpose**: Download flag images, create directory

- [x] T001 Download VN and EN flag images from Figma to `public/assets/flags/vn.png` and `public/assets/flags/en.png` using `get_media_files` tool (fileKey: 9ypp4enmFmdK3YAFJLIu6C, frameId: 186:1695)
- [x] T002 Create test directory `src/components/ui/__tests__/` if not exists

---

## Phase 2: Foundation (LanguageSelector Component)

**Purpose**: Build the reusable LanguageSelector — BLOCKS integration

### Tests First

- [x] T003 Write tests for LanguageSelector in `src/components/ui/__tests__/LanguageSelector.test.tsx` — renders button with current locale text "VN", renders flag image, renders ChevronDownIcon, clicking button opens dropdown, dropdown shows VN and EN options with flag images, active locale (VN) has highlighted background, clicking EN option calls locale change and closes dropdown, clicking outside closes dropdown, pressing Escape closes dropdown, dropdown has aria-expanded attribute, dropdown closed by default

### Implementation

- [x] T004 Implement LanguageSelector in `src/components/ui/LanguageSelector.tsx` — "use client". Internal state: `currentLocale` (read from cookie `NEXT_LOCALE` on mount, default "vi"), `isOpen` (boolean).

  **Language config**: array `[{ code: "vi", label: "VN", flag: "/assets/flags/vn.png" }, { code: "en", label: "EN", flag: "/assets/flags/en.png" }]`.

  **Button**: flex items-center gap-1, px-4 py-2, rounded, text-white hover:bg-white/10 transition-colors. Content: flag Image (20×14, rounded-sm) + locale label (16px/700 white Montserrat) + ChevronDownIcon (rotate 180deg when open, transition-transform duration-150). `aria-expanded={isOpen}`, `aria-haspopup="true"`.

  **Dropdown** (when isOpen): absolute top-full right-0 mt-2, min-w-[120px], p-2, rounded-xl, border border-[#998C5F], bg-[rgba(0,16,26,0.95)], z-50. Each option: flex items-center gap-2, px-4 py-3, rounded-lg, cursor-pointer. Flag Image (24×16). Label (16px/700 white). Active option: bg-[rgba(255,234,158,0.15)]. Hover: bg-white/10.

  **Behavior**: Click option → set cookie `NEXT_LOCALE={code}` with path=/ and max-age=365 days → update `currentLocale` state → close dropdown. Click outside (useEffect mousedown listener) → close. Escape key → close. `role="menu"` on dropdown, `role="menuitem"` on options.

  **Responsive**: On mobile (max-md), hide locale label text, show only flag + chevron.

**Checkpoint**: LanguageSelector works standalone — dropdown opens, options clickable, cookie set

---

## Phase 3: US1 + US2 — Integration (Priority: P1)

**Goal**: Replace static "VN" buttons in Header and LoginHeader

- [x] T005 [P] [US1] Replace static language button in Header with LanguageSelector in `src/components/layout/Header.tsx` — remove the hardcoded `<button>VN<ChevronDownIcon /></button>` block (lines 60-67), import and render `<LanguageSelector />` in its place. Keep same position in flex layout
- [x] T006 [P] [US1] Replace static language button in LoginHeader with LanguageSelector in `src/components/login/LoginHeader.tsx` — remove the hardcoded `<button>VN<ChevronDownIcon /></button>` block (lines 15-24), import and render `<LanguageSelector />`. LoginHeader is a Server Component — since LanguageSelector is "use client", it can be rendered as a child without issue

**Checkpoint**: Both headers show functional language dropdown

---

## Phase 4: Polish & Validation

- [x] T007 Update Header tests in `src/components/layout/__tests__/Header.test.tsx` — update test that checks for "VN" text to account for LanguageSelector rendering (may need to adjust text query)
- [x] T008 Run full test suite `npx vitest run` — verify all tests pass alongside existing 287 tests
- [x] T009 Run build `npx next build` — verify no type errors, no lint errors
- [x] T010 Visual verification — start dev server, navigate to any page, click language button in header → dropdown opens with VN (highlighted) and EN options, click EN → button changes to EN with UK flag, refresh → EN persists. Same on /login page

**Checkpoint**: Language Selector feature complete and validated

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundation)**: Depends on T001 (flag images)
- **Phase 3 (US1+US2)**: Depends on T004 (LanguageSelector exists)
- **Phase 4 (Polish)**: Depends on ALL prior phases

### Parallel Opportunities

- **Phase 3**: T005 + T006 in parallel (different files)

---

## Implementation Strategy

### Total: 10 tasks
- Setup: 2 tasks
- Foundation: 2 tasks (test + impl)
- US1+US2 (Integration): 2 tasks
- Polish: 4 tasks

### MVP First
1. Phase 1 + 2 (assets + component)
2. Phase 3 (wire into headers)
3. **STOP and VALIDATE**: Dropdown works in both headers
4. Phase 4 (polish)
