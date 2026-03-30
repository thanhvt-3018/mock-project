# Implementation Plan: Login

**Frame**: `662:14387-Login`
**Date**: 2026-03-12
**Spec**: `specs/662:14387-Login/spec.md`

---

## Summary

Implement the SAA 2025 login page with full-screen hero background, "ROOT FURTHER" key visual, and Google OAuth authentication via Supabase. The page is the application entry point — unauthenticated users see the login screen; authenticated users are redirected to `/`. The implementation covers the UI (hero with gradient overlays, simplified header, login button), the auth flow (Supabase `signInWithOAuth` + callback route), and middleware for session-based route protection.

---

## Technical Context

**Language/Framework**: TypeScript 5.x / Next.js 15 (App Router)
**Primary Dependencies**: React 19, TailwindCSS 4.x, @supabase/ssr
**Database**: Supabase (Auth only — no custom tables for this feature)
**Testing**: Vitest + @testing-library/react + jsdom
**State Management**: Local component state (minimal — just button loading state)
**API Style**: Next.js API routes for OAuth callback

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (PascalCase components, camelCase hooks)
- [x] Uses approved libraries and patterns (Supabase Auth, TailwindCSS)
- [x] Adheres to folder structure guidelines (`src/app/login/`, `src/components/login/`)
- [x] Meets security requirements (Supabase Auth — no custom auth, OWASP compliant)
- [x] Follows testing standards (TDD — tests before implementation)
- [x] Server Components by default — `"use client"` only for interactive login button

**Violations**: None

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based — login-specific components in `src/components/login/`
- **Styling Strategy**: TailwindCSS utility classes matching design-style.md tokens
- **Data Fetching**: Server-side session check in page component to redirect if authenticated
- **Header Strategy**: Create a `LoginHeader` component (simplified variant) rather than adding complexity to the existing `Header`. The login header is fundamentally different (no nav, no profile/notifications), so a separate component is cleaner.
- **Footer Strategy**: Reuse the existing `Footer` component — the login footer design is similar enough (copyright text centered). The existing Footer also has nav links which won't appear on the login page, so create a `LoginFooter` or pass a `variant` prop. Given the Footer is quite different (login = copyright only, centered), a separate `LoginFooter` is cleaner.

### Backend Approach

- **Auth Flow**: Supabase `signInWithOAuth({ provider: 'google' })` initiates redirect to Google
- **Callback**: `/api/auth/callback` route exchanges the auth code for a session
- **Session Check**: Server-side `createClient()` in page to check existing session → redirect to `/`
- **Middleware**: Create `src/middleware.ts` to protect routes and redirect authenticated users from `/login`

### Integration Points

- **Existing Services**: `src/libs/supabase/client.ts` (browser), `src/libs/supabase/server.ts` (server), `src/libs/supabase/middleware.ts`
- **Shared Components**: None reused directly — login page has its own header/footer variants
- **Shared Assets**: `public/assets/homepage/hero-bg.png`, `root-further-logo.png`, `saa-logo.png`

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/662:14387-Login/
├── spec.md              # Feature specification
├── design-style.md      # Design specifications
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### Source Code (affected areas)

```text
src/
├── app/
│   ├── login/
│   │   └── page.tsx                    # Login page (Server Component)
│   └── api/
│       └── auth/
│           └── callback/
│               └── route.ts            # OAuth callback handler
├── components/
│   ├── login/
│   │   ├── LoginHeader.tsx             # Simplified header (logo + language)
│   │   ├── LoginFooter.tsx             # Minimal footer (copyright only)
│   │   ├── LoginHero.tsx               # Hero section (background + gradients + content)
│   │   ├── GoogleLoginButton.tsx       # "use client" — OAuth trigger + loading state
│   │   └── __tests__/
│   │       ├── LoginHeader.test.tsx
│   │       ├── LoginFooter.test.tsx
│   │       ├── LoginHero.test.tsx
│   │       └── GoogleLoginButton.test.tsx
│   └── ui/
│       └── icons/
│           └── GoogleIcon.tsx          # Google "G" multicolor icon component
├── middleware.ts                        # Route protection middleware
```

### Modified Files

| File | Changes |
|------|---------|
| None | Login is a new route — no existing files need modification |

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@supabase/ssr` | (already installed) | Supabase SSR client |
| `@supabase/supabase-js` | (already installed) | Supabase JS client |

No new dependencies required.

---

## Implementation Strategy

### Phase Breakdown

#### Phase 0: Asset Preparation
- Verify existing assets: `hero-bg.png`, `root-further-logo.png`, `saa-logo.png` — all exist in `public/assets/homepage/`
- Create `GoogleIcon` component (multicolor SVG icon following project icon pattern)
- No new assets need downloading

#### Phase 1: Foundation
- Create TypeScript types for auth (if needed)
- Create `GoogleIcon` component
- Set up the `/login` route directory

#### Phase 2: Core UI (US1 - Google OAuth Login)
- **LoginHeader**: Simplified header with logo + language selector
- **LoginFooter**: Minimal footer with copyright
- **LoginHero**: Full-screen hero with background image, gradient overlays, key visual, description text
- **GoogleLoginButton**: Client component with Supabase `signInWithOAuth`, loading state, error handling
- **Login Page**: Server Component assembling all parts, server-side auth check for redirect

#### Phase 3: Auth Backend (US1 + US2)
- **OAuth Callback Route**: `/api/auth/callback/route.ts` — exchange code for session, redirect to `/`
- **Middleware**: `src/middleware.ts` — check session, redirect authenticated users from `/login` to `/`, protect other routes
- **Error Handling**: Display auth errors on login page via URL search params

#### Phase 4: Polish
- Loading states (button spinner)
- Error message display
- Accessibility (keyboard navigation, screen reader labels, focus management)
- Responsive behavior (mobile/tablet/desktop)

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Supabase Google OAuth not configured | Medium | High | Document required Supabase dashboard setup; fail gracefully with clear error |
| Environment variables missing | Medium | High | Check env vars at startup; show dev-friendly error |
| Middleware conflicts with static pages | Low | Medium | Carefully configure matcher to exclude static assets and public routes |

### Estimated Complexity

- **Frontend**: Low — straightforward hero layout with gradients
- **Backend**: Low — standard Supabase OAuth callback pattern
- **Testing**: Medium — mocking Supabase client for auth flows

---

## Integration Testing Strategy

### Test Scope

- [x] **Component interactions**: LoginHero renders GoogleLoginButton, button triggers auth
- [x] **External dependencies**: Supabase Auth SDK (mocked in tests)
- [ ] **Data layer**: N/A — no database operations
- [x] **User workflows**: Login flow end-to-end

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Button click → initiate OAuth, loading state toggle |
| App ↔ External API | Yes | Supabase signInWithOAuth call, callback code exchange |
| Cross-platform | Yes | Responsive layout verification |

### Test Environment

- **Environment type**: Local (jsdom via Vitest)
- **Test data strategy**: Mocked Supabase client
- **Isolation approach**: Fresh mock state per test

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase client | Mock | Cannot test real OAuth in unit tests |
| `next/navigation` | Mock | Mock `useRouter`, `redirect` for navigation tests |
| `next/image` | Default | Next.js test config handles this |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Login page renders hero, description, and Google login button
   - [x] Clicking login button calls Supabase `signInWithOAuth` with `{ provider: 'google' }`
   - [x] Button shows loading state while OAuth is in progress
   - [x] OAuth callback exchanges code and redirects to `/`

2. **Error Handling**
   - [x] Auth error displays user-friendly message
   - [x] Button returns to default state after error

3. **Edge Cases**
   - [x] Already authenticated user is redirected from `/login` to `/`
   - [x] Missing environment variables show clear error in development

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| UI components | 90%+ | High |
| Auth flow (mocked) | 85%+ | High |
| Error scenarios | 75%+ | Medium |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` completed
- [x] `design-style.md` completed
- [x] Supabase client libraries installed and configured (`src/libs/supabase/`)
- [ ] Supabase Google OAuth provider enabled in Supabase dashboard (external config)
- [ ] Environment variables set: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

### External Dependencies

- Supabase project with Google OAuth provider enabled
- Google Cloud Console OAuth credentials configured for Supabase

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order

---

## Notes

- The login page lives at `/login` (not under `(auth)` route group for now — keep it simple)
- Assets are shared with homepage (`public/assets/homepage/`) — no duplication needed
- The `LoginHeader` is intentionally separate from the main `Header` to avoid prop complexity. The login header has no nav links, no notifications, no profile — it's a fundamentally different component.
- The `LoginFooter` is also separate — the main `Footer` has logo + nav links + copyright, while login only has centered copyright text.
- Middleware will be created with a careful matcher to avoid interfering with static assets, `_next` paths, and public routes.
- The Google icon must be a React component (not an img tag) per constitution — use inline SVG with the official Google "G" colors.
