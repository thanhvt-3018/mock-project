# Implementation Plan: Countdown Prelaunch Page

**Frame**: `2268:35127-Countdown-Prelaunch`
**Spec**: `spec.md`
**Created**: 2026-03-24

---

## Constitution Compliance

| Requirement | Constitution Rule | Status |
|-------------|-------------------|--------|
| TypeScript | Strict mode | ✅ Compliant |
| Components | "use client" for interactive | ✅ Compliant |
| Testing | TDD mandatory | ✅ Planned |
| Fonts | Montserrat (Google Fonts) | ✅ Compliant |

---

## Architecture Decisions

### Frontend

- **Reuse `useCountdown` hook** — existing hook at `src/hooks/useCountdown.ts` already returns `{ days, hours, minutes, isExpired }` with 60s interval. Perfect fit.
- **New route**: `/countdown` page — standalone full-screen page, no Header/Footer
- **Single component**: `CountdownTimer` — "use client", renders the digit cards and labels
- **LED font**: Use Montserrat with `font-variant-numeric: tabular-nums` as fallback. Optionally add a web font like "Digital-7" later (P3)
- **No new dependencies** — pure CSS + existing hooks
- **Background**: Reuse `hero-bg.png` from `public/assets/homepage/` (same key visual)

### Key Design Decisions

1. **Digit cards are pure CSS** — translucent gray bg, gold border, large white text. No images.
2. **Each digit is separate** — "05" renders as two cards: "0" and "5"
3. **Redirect on expiry** — when `isExpired` is true, `router.push('/')`
4. **No SSR for countdown** — "use client" renders the timer client-side to avoid hydration mismatch from `Date.now()`
5. **Target date as constant** — configurable in the component or via env var

---

## Project Structure

### New Files

| File | Purpose |
|------|---------|
| `src/app/countdown/page.tsx` | Countdown prelaunch page route |
| `src/components/countdown/CountdownTimer.tsx` | Timer display component |
| `src/components/countdown/__tests__/CountdownTimer.test.tsx` | Tests |

### Modified Files

None — this is a standalone page with no integration into existing pages.

### Dependencies

None.

---

## Implementation Approach

### Phase 1: Foundation
- Create `CountdownTimer` component with digit cards + labels
- Wire to existing `useCountdown` hook
- Create `/countdown` page with full-screen layout + background

### Phase 2: Polish
- Responsive styles (mobile digit sizes)
- Redirect on expiry
- Accessibility (aria-live for timer, aria-label)
- Run tests + build

---

## Testing Strategy

| Type | Focus | Coverage |
|------|-------|----------|
| Unit | CountdownTimer rendering with mock values | 80% |
| Unit | Digit splitting (05 → "0", "5") | 100% |
| Unit | useCountdown hook (already tested — 6 tests exist) | Already done |

---

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Hydration mismatch from Date.now() | Medium | "use client" + suppressHydrationWarning or render after mount |
| LED font not available | Low | Montserrat tabular-nums fallback looks clean |

---

## Notes

- The existing `useCountdown` hook has 6 passing tests in `src/hooks/__tests__/useCountdown.test.ts` — no need to rewrite
- The `hero-bg.png` background is already in `public/assets/homepage/` — reuse it
- This page should be accessible even without authentication (public prelaunch)
- The middleware must be updated to allow unauthenticated access to `/countdown`
