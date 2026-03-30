# Feature Specification: Login

**Frame ID**: `662:14387`
**Frame Name**: `Login`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-12
**Status**: Draft

---

## Overview

The Login page is the entry point for Sun* Annual Awards 2025. It displays a full-screen hero with the "ROOT FURTHER" key visual, a welcome message, and a single "LOGIN With Google" button. Users authenticate via Google OAuth through Supabase Auth. Upon successful login, they are redirected to the homepage. The page uses a simplified header (logo + language selector only — no nav links or profile/notification icons) and a minimal footer with copyright text.

---

## User Scenarios & Testing

### User Story 1 - Google OAuth Login (Priority: P1)

A Sun* employee visits the login page and clicks "LOGIN With Google" to authenticate using their Google account. Upon successful authentication, they are redirected to the homepage.

**Why this priority**: This is the sole authentication method and the core purpose of the page. Without it, users cannot access the application.

**Independent Test**: Navigate to `/login`, click the Google login button, complete OAuth flow, verify redirect to `/`.

**Acceptance Scenarios**:

1. **Given** an unauthenticated user on the login page, **When** they click "LOGIN With Google", **Then** the Supabase Google OAuth flow is initiated (redirect to Google consent screen).
2. **Given** the user completes Google consent, **When** the OAuth callback is received, **Then** a Supabase session is created and the user is redirected to `/`.
3. **Given** the user is already authenticated, **When** they navigate to `/login`, **Then** they are automatically redirected to `/`.

---

### User Story 2 - Login Error Handling (Priority: P1)

When OAuth authentication fails (user cancels, network error, unauthorized domain), the user sees an appropriate error message and can retry.

**Why this priority**: Error handling is essential for a usable login flow — users must understand what went wrong.

**Independent Test**: Simulate an OAuth failure (cancel flow, expired token), verify error message is displayed and retry is possible.

**Acceptance Scenarios**:

1. **Given** the user is on the Google consent screen, **When** they cancel the flow, **Then** they return to the login page with no error (silent cancel).
2. **Given** a network error occurs during OAuth, **When** the callback fails, **Then** an error message is displayed: "Đăng nhập thất bại. Vui lòng thử lại."
3. **Given** the login button was clicked, **When** the OAuth flow is in progress, **Then** the button shows a loading state (disabled + spinner) and prevents double-clicks.

---

### User Story 3 - Language Selector (Priority: P3)

The user can switch the interface language between Vietnamese and English using the header language selector.

**Why this priority**: Internationalization is a future enhancement; the current design shows only "VN" with a dropdown indicator.

**Independent Test**: Click the language selector, verify dropdown appears with language options.

**Acceptance Scenarios**:

1. **Given** the user is on the login page, **When** they click the "VN" language selector, **Then** a dropdown shows available languages.
2. **Given** the dropdown is open, **When** the user selects a language, **Then** the page content updates to the selected language.

---

### Edge Cases

- What happens when the user's Google account is not in the allowed domain? → Show error: "Tài khoản không được phép truy cập."
- What happens when cookies are blocked? → Supabase session cannot persist; show a friendly message.
- What happens on very slow connections? → Button loading state persists until timeout, then shows retry option.

---

## UI/UX Requirements

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| A_Header (Login variant) | Simplified header: SAA logo (left) + VN language selector (right). No nav links, no notification/profile icons. Semi-transparent dark background. | Logo: no interaction on login page. Language: click opens dropdown. |
| B.1_Key Visual | "ROOT FURTHER" logo image displayed large on the left side of the hero area. | Static display, no interaction. |
| B.2_Content | Two-line welcome text: "Bắt đầu hành trình của bạn cùng SAA 2025." and "Đăng nhập để khám phá!" | Static display. |
| B.3_Login Button | Gold (#FFEA9E) button with text "LOGIN With Google" + Google icon. | Click → initiate OAuth. Hover → subtle shadow/lift. Loading → disabled + spinner. |
| C_Keyvisual | Full-screen background artwork with gradient overlays (left-to-right fade to dark, bottom-to-top fade to dark). | Static background. |
| D_Footer | Minimal footer with copyright text "Bản quyền thuộc về Sun* © 2025", border-top divider. | Static display. |

### Navigation Flow

- From: Direct URL `/login` or redirect from protected routes
- To: `/` (homepage) after successful authentication
- Triggers: Successful Google OAuth callback

### Visual Requirements

- Responsive breakpoints: mobile (320px+), tablet (768px+), desktop (1024px+)
- Animations/Transitions: Button hover lift effect, loading spinner on auth in progress
- Accessibility: Button has clear label, keyboard focusable, loading state announced to screen readers
- **Full visual specs**: See `design-style.md`

---

## Requirements

### Functional Requirements

- **FR-001**: System MUST provide Google OAuth login via Supabase Auth
- **FR-002**: System MUST redirect authenticated users away from the login page to `/`
- **FR-003**: System MUST show a loading state on the login button while OAuth is in progress
- **FR-004**: System MUST handle OAuth errors gracefully with user-friendly messages
- **FR-005**: System MUST create and persist a Supabase session upon successful authentication
- **FR-006**: System MUST use the simplified header variant (no nav links, no profile/notification)

### Technical Requirements

- **TR-001**: Authentication MUST use Supabase Auth with Google OAuth provider — no custom auth
- **TR-002**: OAuth callback MUST be handled via Next.js API route (`/api/auth/callback`)
- **TR-003**: Middleware MUST check session and redirect authenticated users from `/login` to `/`
- **TR-004**: The login page MUST be a public route (no auth required to view)
- **TR-005**: Environment variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` MUST be configured

### Key Entities

- **Session**: Supabase auth session containing user info, access token, refresh token
- **User**: Google profile data (email, name, avatar) stored by Supabase Auth

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/api/auth/callback` | GET | Handle Supabase OAuth callback, exchange code for session | New |
| Supabase `signInWithOAuth` | Client SDK | Initiate Google OAuth flow | Exists (Supabase SDK) |

---

## Success Criteria

### Measurable Outcomes

- **SC-001**: Users can successfully authenticate via Google OAuth and land on the homepage
- **SC-002**: Authentication errors display clear, localized error messages
- **SC-003**: Already-authenticated users are redirected from `/login` to `/` within 1 second

---

## Out of Scope

- Registration / sign-up (handled by Supabase automatically on first Google login)
- Password-based authentication
- Language switching implementation (P3 — deferred)
- "Remember me" or session duration configuration
- Social logins other than Google

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [x] Supabase client setup exists (`src/libs/supabase/client.ts`, `server.ts`, `middleware.ts`)
- [ ] Supabase Google OAuth provider enabled in Supabase dashboard
- [ ] Environment variables configured in `.env`

---

## Notes

- The login page header is a **simplified variant** of the main `Header` component — only logo + language selector, no nav links or profile/notification icons. This can be achieved with a `variant="login"` prop or a separate `LoginHeader` component.
- The key visual background and "ROOT FURTHER" logo assets already exist in `public/assets/homepage/`.
- The Google icon within the login button should be an inline SVG icon component, consistent with the project's icon pattern.
- The gradient overlays (left-to-right and bottom-to-top) are critical for readability of the text content over the key visual.
