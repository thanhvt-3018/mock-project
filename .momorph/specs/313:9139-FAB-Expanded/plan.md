# Implementation Plan: FAB Expanded State

**Frame**: `313:9139-FAB-Expanded`
**Spec**: `spec.md`
**Created**: 2026-03-24

---

## Constitution Compliance

| Requirement | Constitution Rule | Status |
|-------------|-------------------|--------|
| TypeScript | Strict mode | ✅ Compliant |
| Components | "use client" for interactive | ✅ Already is |
| Testing | TDD mandatory | ✅ Planned |

---

## Architecture Decisions

### Frontend

- **Modify existing `WidgetButton`** — add `isExpanded` state + expanded menu rendering. No new component files needed.
- **Props-based callbacks**: `onWriteKudo?: () => void` for "Viết KUDOS", `onTheLeLink?: string` for "Thể lệ" navigation target (default `/awards-information`)
- **Click-outside close**: useRef + useEffect mousedown pattern (same as LanguageSelector, HashtagField)
- **Reuse existing icons**: PencilIcon, SAAMiniIcon, CloseIcon

### Key Decisions

1. **Single component modification** — WidgetButton handles both collapsed and expanded states internally
2. **"Viết KUDOS" callback** — pages pass `onWriteKudo` to open WriteKudoModal. On `/kudos` page this wires to the existing WriteKudoProvider state. On other pages, it can navigate to `/kudos` or be no-op for now.
3. **"Thể lệ" link** — navigates to `/awards-information` using `next/link` or `router.push`
4. **Animation** — CSS transitions for opacity + translateY on action buttons

---

## Project Structure

### New Files

| File | Purpose |
|------|---------|
| `src/components/homepage/__tests__/WidgetButton.test.tsx` | Tests for expanded FAB |

### Modified Files

| File | Changes |
|------|---------|
| `src/components/homepage/WidgetButton.tsx` | Add `isExpanded` state, expanded menu, close button, click-outside, props |
| `src/app/kudos/page.tsx` | Pass `onWriteKudo` callback to WidgetButton |
| `src/app/page.tsx` | No change needed (WidgetButton works standalone) |
| `src/app/awards-information/page.tsx` | No change needed |

### Dependencies

None.

---

## Implementation Approach

### Phase 1: Foundation (Toggle + Expanded UI)
- Update WidgetButton with toggle state
- Add expanded menu (Thể lệ + Viết KUDOS buttons + red close)
- Click-outside close
- Tests

### Phase 2: Integration
- Wire "Viết KUDOS" to WriteKudoModal on /kudos page
- Wire "Thể lệ" to navigation

### Phase 3: Polish
- Animation (slide up + fade)
- Run tests + build

---

## Testing Strategy

| Type | Focus | Coverage |
|------|-------|----------|
| Unit | WidgetButton collapsed/expanded toggle, action clicks, close | 80% |

---

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Breaking existing WidgetButton on 3 pages | Medium | Keep collapsed as default, expanded opt-in via click |
| WriteKudoModal not available on non-kudos pages | Low | "Viết KUDOS" navigates to /kudos on non-kudos pages |

---

## Notes

- WidgetButton is used on 3 pages: `/`, `/awards-information`, `/kudos`
- Only `/kudos` has WriteKudoModal — on other pages, "Viết KUDOS" should navigate to `/kudos`
- The close button replaces the collapsed pill in the same fixed position
- Existing PencilIcon, SAAMiniIcon, CloseIcon components are reused
