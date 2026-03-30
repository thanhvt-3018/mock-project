# Implementation Plan: View Kudo Detail

**Frame**: `520:18779-View-Kudo`
**Spec**: `spec.md`
**Created**: 2026-03-23

---

## Constitution Compliance

| Requirement | Constitution Rule | Status |
|-------------|-------------------|--------|
| TypeScript | Strict mode | ✅ Compliant |
| Components | Server-first, "use client" for interactive | ✅ Compliant |
| Testing | TDD mandatory | ✅ Planned |
| Icons | React components, not img | ✅ Reuse existing |

---

## Architecture Decisions

### Frontend
- **Single component**: `ViewKudoModal` — one "use client" component that renders the full detail view
- **Portal pattern**: React Portal to `document.body`, same as `WriteKudoModal` and `SecretBoxModal`
- **State management**: Props-driven (`isOpen`, `kudoPost`, `onClose`) — no new hooks needed
- **Reuse**: `HeartButton`, `CopyLinkButton` from existing kudos components. `useHeartToggle` hook already built
- **No new route**: This is a modal overlay on `/kudos`, not a separate page

### Key Design Decision: Dark Theme Modal
Unlike WriteKudoModal (cream bg #FFF8E1), this modal has a dark bg (~rgba(11,18,24,0.95)) with a white content card inside. All text on the dark bg is white.

---

## Project Structure

### New Files

| File | Purpose |
|------|---------|
| `src/components/kudos/ViewKudoModal.tsx` | Full kudo detail modal |
| `src/components/kudos/__tests__/ViewKudoModal.test.tsx` | Tests |

### Modified Files

| File | Changes |
|------|---------|
| `src/components/kudos/KudoPost.tsx` | Add click handler to open ViewKudoModal |
| `src/components/kudos/HighlightKudoCard.tsx` | Add click handler on "Xem chi tiết" |
| `src/components/kudos/KudosFeed.tsx` | Add ViewKudoModal state + render |
| `src/components/kudos/HighlightKudos.tsx` | Add ViewKudoModal state + render |

### Dependencies
None — no new packages.

---

## Implementation Approach

### Phase 1: Foundation
- Create `ViewKudoModal` component with full layout
- Sender→Receiver section (avatars, names, departments, badges)
- Timestamp + Title
- Content card (white, scrollable)
- Image thumbnails
- Hashtags (gold)
- Action bar (HeartButton, CopyLinkButton, Đóng)
- Modal open/close (Escape, overlay click, Đóng button)
- Portal rendering

### Phase 2: Integration (US1 + US2)
- Wire "Xem chi tiết" click in `HighlightKudoCard` to open modal
- Wire click in `KudoPost` to open modal
- State management in parent components
- Pass KudoPost data to modal

### Phase 3: Polish
- Responsive styles
- Accessibility (role="dialog", aria-modal, focus trap)
- Run tests + build

---

## Testing Strategy

| Type | Focus | Coverage |
|------|-------|----------|
| Unit | ViewKudoModal rendering | 80% |
| Unit | Open/close behavior | Key flows |
| Unit | Reused components (HeartButton, CopyLinkButton) | Already tested |

---

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Long content overflow | Low | max-h + overflow-y-auto on content card |
| Reuse conflicts with existing HeartButton/CopyLinkButton styling | Low | These are already themed for dark bg |

---

## Notes

- `KudoPostSender` pattern is reused but rendered differently (centered, no star rating, badge instead)
- The send arrow between sender/receiver uses existing `SendIcon` or `ArrowUpRightIcon`
- Category badge is a red pill (#CF1322) with white text — new inline element, not a separate component
- Content text is larger (20px vs 16px in feed) for reading comfort
- Image thumbnails are 80×80 rounded-xl, same as in ImageAttachment but read-only (no delete button)
