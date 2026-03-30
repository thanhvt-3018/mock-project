# Tasks: Login

**Frame**: `662:14387-Login`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Icon component, directory structure, verify existing assets

- [x] T001 [P] Create GoogleIcon component (multicolor Google "G" logo, 24×24, `className` prop, `aria-hidden="true"`) in `src/components/ui/icons/GoogleIcon.tsx`
- [x] T002 [P] Write tests for GoogleIcon (renders SVG, accepts className, has aria-hidden) in `src/components/login/__tests__/GoogleIcon.test.tsx`
- [x] T003 Create login route directory `src/app/login/` and callback route directory `src/app/api/auth/callback/`

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Core auth infrastructure required by ALL user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 [P] Write tests for OAuth callback route (mock Supabase server client: success → redirect `/`, missing code → redirect `/login?error=auth_callback_failed`, exchange failure → redirect with error) in `src/components/login/__tests__/AuthCallback.test.tsx`
- [x] T005 [P] Write tests for middleware (mock Supabase middleware client: unauthenticated → redirect `/login`, authenticated on `/login` → redirect `/`, public routes pass through) in `src/components/login/__tests__/Middleware.test.tsx`
- [x] T006 Implement OAuth callback API route in `src/app/api/auth/callback/route.ts` — GET handler using `createClient` from `src/libs/supabase/server.ts`, read `code` from search params, call `supabase.auth.exchangeCodeForSession(code)`, redirect to `/` on success, redirect to `/login?error=auth_callback_failed` on failure
- [x] T007 Implement Next.js middleware in `src/middleware.ts` — use `createClient` from `src/libs/supabase/middleware.ts`, check `supabase.auth.getUser()`, redirect unauthenticated to `/login` for protected routes, redirect authenticated from `/login` to `/`. Config matcher excludes: `_next/static`, `_next/image`, `favicon.ico`, `assets/`, `api/auth/callback`

**Checkpoint**: Auth infrastructure ready — UI implementation can begin

---

## Phase 3: User Story 1 — Google OAuth Login (Priority: P1) 🎯 MVP

**Goal**: User can view the login page and authenticate via Google OAuth

**Independent Test**: Navigate to `/login`, see hero + button, click "LOGIN With Google" → OAuth flow initiates

### Tests First (US1)

- [x] T008 [P] [US1] Write tests for LoginHeader in `src/components/login/__tests__/LoginHeader.test.tsx` — renders SAA logo image (52×48), renders "VN" language text, renders ChevronDownIcon, does NOT render nav links, does NOT render notification/profile buttons
- [x] T009 [P] [US1] Write tests for LoginFooter in `src/components/login/__tests__/LoginFooter.test.tsx` — renders copyright text "Bản quyền thuộc về Sun* © 2025", has border-t border-[#2E3940], centered text, does NOT render nav links or logo
- [x] T010 [P] [US1] Write tests for LoginHero in `src/components/login/__tests__/LoginHero.test.tsx` — renders ROOT FURTHER logo image (451×200 desktop), renders description text ("Bắt đầu hành trình..." and "Đăng nhập để khám phá!"), renders GoogleLoginButton, has gradient overlay elements
- [x] T011 [P] [US1] Write tests for GoogleLoginButton in `src/components/login/__tests__/GoogleLoginButton.test.tsx` — renders "LOGIN With Google" text, renders GoogleIcon (24×24), calls Supabase `signInWithOAuth({ provider: 'google' })` on click, shows loading state (disabled + "Đang xử lý...") while OAuth in progress

### Implementation (US1)

- [x] T012 [P] [US1] Implement LoginHeader in `src/components/login/LoginHeader.tsx` — Server Component, fixed top-0 z-50, h-20, bg rgba(11,15,18,0.8), px-36 (px-4 mobile, px-10 tablet), flex justify-between items-center. Left: SAA logo Image 52×48 from `/assets/homepage/saa-logo.png`. Right: language button with "VN" text (16px/700 white) + ChevronDownIcon
- [x] T013 [P] [US1] Implement LoginFooter in `src/components/login/LoginFooter.tsx` — Server Component, border-t border-[#2E3940], px-[90px] py-10 (px-4 py-6 mobile, px-10 py-8 tablet), flex justify-center items-center. Text: "Bản quyền thuộc về Sun* © 2025" (Montserrat 16px/700 white centered)
- [x] T014 [US1] Implement GoogleLoginButton in `src/components/login/GoogleLoginButton.tsx` — "use client", uses `createClient` from `src/libs/supabase/client.ts`. Button: h-[60px] px-6 py-4 bg-[#FFEA9E] rounded-lg flex items-center gap-2. Text: "LOGIN With Google" (Montserrat 22px/700 #00101A) + GoogleIcon 24×24. onClick: `supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: '${origin}/api/auth/callback' } })`. Loading: useState, set true on click, disable button, show "Đang xử lý..." text. Hover: brightness-105 -translate-y-px. Focus: outline-2 outline-[#FFEA9E] outline-offset-2. Mobile: w-full h-[52px] text-[18px]
- [x] T015 [US1] Implement LoginHero in `src/components/login/LoginHero.tsx` — Server Component, relative z-[4], flex flex-col, px-36 py-24 (px-4 py-12 mobile, px-10 py-16 tablet), min-h-[calc(100vh-91px)]. Layout: flex-1 flex flex-col justify-center. Key visual: Image 451×200 (280px mobile, 360px tablet). Gap 80px (gap-20). Text block with pl-4: description "Bắt đầu hành trình của bạn cùng SAA 2025.\nĐăng nhập để khám phá!" (text-xl font-bold leading-[40px] tracking-[0.5px] text-white, max-w-[480px]). Gap 24px (gap-6). GoogleLoginButton below text
- [x] T016 [US1] Implement Login page in `src/app/login/page.tsx` — Server Component. Auth check: `createClient()` from server.ts, `supabase.auth.getUser()`, if user exists `redirect('/')`. Layout: min-h-screen bg-[#00101A] relative. Layers: (1) Image absolute inset-0 z-[1] `/assets/homepage/hero-bg.png` fill cover, (2) div absolute inset-0 z-[2] gradient left→right `linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)`, (3) div absolute inset-0 z-[3] gradient bottom→top `linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)`, (4) LoginHeader, (5) LoginHero, (6) LoginFooter. Export metadata `{ title: "Đăng nhập — SAA 2025" }`

**Checkpoint**: US1 complete — user can view login page and initiate Google OAuth

---

## Phase 4: User Story 2 — Login Error Handling (Priority: P1)

**Goal**: Auth errors displayed with user-friendly messages, retry possible

**Independent Test**: Navigate to `/login?error=auth_callback_failed`, see error message, click retry

### Tests First (US2)

- [x] T017 [US2] Write error handling tests in `src/components/login/__tests__/GoogleLoginButton.test.tsx` — test `error=auth_callback_failed` shows "Đăng nhập thất bại. Vui lòng thử lại.", test `error=access_denied` shows "Bạn đã hủy đăng nhập.", test unknown error shows "Có lỗi xảy ra. Vui lòng thử lại.", test error clears on retry click, test button returns to default state after error

### Implementation (US2)

- [x] T018 [US2] Enhance GoogleLoginButton error handling in `src/components/login/GoogleLoginButton.tsx` — read `error` from `useSearchParams()`, error message mapping: `auth_callback_failed` → "Đăng nhập thất bại. Vui lòng thử lại.", `access_denied` → "Bạn đã hủy đăng nhập.", default → "Có lỗi xảy ra. Vui lòng thử lại." Display as red text (text-red-400) below button. Clear error on retry click (router.replace to remove params). `aria-live="polite"` on error region

**Checkpoint**: US1 + US2 complete — full auth flow with error handling

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Responsive, accessibility, final validation

- [x] T019 [P] Verify responsive styles across all login components — mobile (px-4, key visual 280px, button full-width h-[52px] text-[18px]), tablet (px-10, key visual 360px), desktop (px-36, full design spec sizes). Gradient left overlay mobile: 40% solid stop. Adjust any missing responsive classes
- [x] T020 [P] Add accessibility improvements — `aria-label="Trang đăng nhập"` on main landmark, `aria-label` on login button, keyboard focus visible on all interactive elements (login button, language selector), ensure focus outline meets WCAG AA contrast
- [x] T021 Run full test suite `npx vitest run` — verify all new login tests pass alongside existing 170 tests
- [x] T022 Run build `npx next build` — verify `/login` route generates, no type errors, no lint errors
- [x] T023 Visual verification — start dev server, navigate to `/login`, compare against Figma. Check: background + gradients render, ROOT FURTHER logo visible, text readable, button styled correctly, header/footer positioned

**Checkpoint**: Login feature complete and validated

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundation)**: Depends on T003 (directories) — BLOCKS all UI work
- **Phase 3 (US1)**: Depends on Phase 2 completion
- **Phase 4 (US2)**: Depends on T014 (GoogleLoginButton exists)
- **Phase 5 (Polish)**: Depends on US1 + US2 completion

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD)
- Components before page assembly
- Page assembly is the final integration task per story

### Parallel Opportunities

- **Phase 1**: T001 + T002 in parallel (icon + tests)
- **Phase 2**: T004 + T005 in parallel (test files); T006 + T007 after
- **Phase 3 Tests**: T008 + T009 + T010 + T011 ALL in parallel (different test files)
- **Phase 3 Impl**: T012 + T013 in parallel (LoginHeader + LoginFooter); T014 after T001 (needs GoogleIcon); T015 after T014; T016 after T012–T015
- **Phase 5**: T019 + T020 in parallel

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (foundation)
2. Complete Phase 3 (US1 — login page + OAuth flow)
3. **STOP and VALIDATE**: Can user see the page and click login?
4. Deploy MVP if ready

### Incremental Delivery

1. Setup + Foundation (T001–T007)
2. US1: Login Page + OAuth (T008–T016) → Test → Deploy
3. US2: Error Handling (T017–T018) → Test → Deploy
4. Polish (T019–T023) → Final validation → Deploy

---

## Notes

- US3 (Language Selector) is P3 and deferred — not in this task list
- Google icon must be inline SVG React component per constitution icon pattern
- Supabase client libraries already installed — no `yarn add` needed
- Existing assets in `public/assets/homepage/` reused — no new downloads
- Middleware matcher must avoid breaking static assets and existing routes
- TDD mandatory — all test tasks precede their implementation tasks
