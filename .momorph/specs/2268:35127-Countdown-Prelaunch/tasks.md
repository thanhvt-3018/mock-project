# Tasks: Countdown Prelaunch Page

**Frame**: `2268:35127-Countdown-Prelaunch`
**Prerequisites**: plan.md, spec.md, design-style.md

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

---

## Phase 1: Setup

**Purpose**: Create directory structure

- [x] T001 Create directory structure: `src/app/countdown/` and `src/components/countdown/__tests__/`

---

## Phase 2: Foundation (CountdownTimer Component)

**Purpose**: Build the countdown display component — BLOCKS page assembly

### Tests First

- [x] T002 Write tests for CountdownTimer in `src/components/countdown/__tests__/CountdownTimer.test.tsx` — renders heading "Sự kiện sẽ bắt đầu sau" in italic, renders 3 unit groups (DAYS, HOURS, MINUTES), renders 6 digit cards total (2 per unit), renders correct digits for given values (e.g., days=0 hours=5 minutes=20 → "0","0","0","5","2","0"), zero-pads all values to 2 digits, renders unit labels in uppercase, calls onExpired callback when isExpired is true

### Implementation

- [x] T003 Implement CountdownTimer in `src/components/countdown/CountdownTimer.tsx` — "use client". Props: days (number), hours (number), minutes (number), isExpired (boolean), onExpired (() => void).

  **Heading**: "Sự kiện sẽ bắt đầu sau" — text-[28px] font-bold italic text-white text-center mb-8 font-[family-name:var(--font-montserrat)]. Responsive: max-md:text-xl.

  **Timer row**: flex items-start justify-center gap-10. Responsive: max-md:gap-6.

  **Countdown unit** (repeated 3x): flex flex-col items-center gap-3. Contains digit pair + label.

  **Digit pair**: flex gap-2. Responsive: max-md:gap-1. Each digit card: w-20 h-[120px] rounded-xl flex items-center justify-center border border-[rgba(153,140,95,0.5)] bg-[rgba(196,196,196,0.3)] text-[96px] text-white font-[family-name:var(--font-montserrat)] tabular-nums. Responsive: max-md:w-14 max-md:h-20 max-md:text-[56px]. Tablet: max-lg:w-16 max-lg:h-24 max-lg:text-[72px].

  **Label**: text-xl font-bold uppercase tracking-[2px] text-white font-[family-name:var(--font-montserrat)]. Responsive: max-md:text-sm.

  **Split logic**: `String(value).padStart(2, '0')` → split into 2 chars → render 2 DigitCards.

  **Expired**: useEffect — when isExpired is true, call onExpired().

**Checkpoint**: CountdownTimer renders correctly with any numeric inputs

---

## Phase 3: US1 — View Countdown Timer (Priority: P1) 🎯 MVP

**Goal**: Full-screen countdown page at `/countdown`

### Tests First

- [x] T004 [P] [US1] Write tests for countdown page in `src/components/countdown/__tests__/CountdownPage.test.tsx` — renders CountdownTimer component, renders background image, page is full-screen (h-screen), does NOT render Header or Footer

### Implementation

- [x] T005 [US1] Implement countdown page in `src/app/countdown/page.tsx` — "use client". Import `useCountdown` from `src/hooks/useCountdown.ts` with target date constant (e.g., `"2025-11-15T09:00:00+07:00"` or env var `NEXT_PUBLIC_EVENT_START_DATE`). Import `useRouter` from next/navigation. Import `CountdownTimer`. Import `Image` from next/image.

  **Layout**: relative min-h-screen bg-[#00101A] overflow-hidden flex items-center justify-center flex-col.

  **Background**: Image absolute inset-0 z-0 from `/assets/homepage/hero-bg.png`, fill, object-cover.

  **Content**: relative z-10 — `<CountdownTimer days={countdown.days} hours={countdown.hours} minutes={countdown.minutes} isExpired={countdown.isExpired} onExpired={() => router.push('/')} />`.

  **Metadata**: export `metadata = { title: "Sắp ra mắt — SAA 2025" }`. Note: Since this is "use client", metadata must be in a separate layout.tsx or removed.

- [x] T006 [US1] Update middleware to allow unauthenticated access to `/countdown` in `src/middleware.ts` — add `/countdown` to the public paths check. Currently middleware redirects unauthenticated users to `/login` — `/countdown` should be accessible without auth, similar to `/login`

**Checkpoint**: US1 complete — /countdown shows live timer, accessible without auth

---

## Phase 4: Polish & Validation

- [x] T007 [P] Add text-shadow glow effect to digit cards in `src/components/countdown/CountdownTimer.tsx` — add inline style `textShadow: '0 0 10px rgba(255,255,255,0.3)'` to digit cards for LED glow effect
- [x] T008 Run full test suite `npx vitest run` — verify all new tests pass alongside existing 298 tests
- [x] T009 Run build `npx next build` — verify `/countdown` route generates, no type errors
- [x] T010 Visual verification — start dev server, navigate to /countdown, verify: full-screen bg with key visual, heading italic white, 6 digit cards with translucent gray bg and gold border, labels DAYS/HOURS/MINUTES in uppercase, timer counts down every minute

**Checkpoint**: Countdown Prelaunch page complete and validated

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundation)**: Depends on T001 (directories)
- **Phase 3 (US1)**: Depends on T003 (CountdownTimer exists)
- **Phase 4 (Polish)**: Depends on ALL prior phases

### Parallel Opportunities

- **Phase 3**: T004 can start as soon as T003 is done

---

## Implementation Strategy

### Total: 10 tasks
- Setup: 1 task
- Foundation: 2 tasks (test + impl)
- US1 (Page + middleware): 3 tasks
- Polish: 4 tasks

### MVP First
1. Phase 1 + 2 (directories + CountdownTimer component)
2. Phase 3 (page + middleware)
3. **STOP and VALIDATE**: /countdown shows live timer
4. Phase 4 (glow effect, tests, build, visual)

### Notes
- Existing `useCountdown` hook (6 tests) is reused — no new hook needed
- Existing `hero-bg.png` is reused — no new assets needed
- This is a standalone page — no changes to existing pages
