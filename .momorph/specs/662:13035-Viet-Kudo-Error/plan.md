# Implementation Plan: Viết Kudo — Error State & Nickname

**Frame**: `662:13035-Viet-Kudo-Error`
**Spec**: `spec.md`
**Created**: 2026-03-23

---

## Overview

This is an **enhancement** to the existing Viết Kudo modal (`520:11602`). All changes modify existing files — no new component files needed except `NicknameField`.

---

## Constitution Compliance

| Requirement | Constitution Rule | Status |
|-------------|-------------------|--------|
| TypeScript | Strict mode | ✅ Compliant |
| Testing | TDD mandatory | ✅ Planned |
| Components | Server-first, "use client" only when interactive | ✅ Compliant |
| Icons | React components, not img tags | ✅ N/A (no new icons) |

---

## Architecture Decisions

### Frontend
- **No new routes or pages** — all changes within existing components
- **State management**: Extend `useWriteKudo` reducer with `nickname` field and `formError` string
- **Validation change**: Remove live `isFormValid` disabled button → always-enabled "Gửi" + error message on click
- **Character counter**: Calculated from editor content by stripping HTML tags, displayed in `KudoEditor`

### Key Design Decisions
1. **"Gửi" button always enabled** — per Figma error state, validation fires on click, not as live disabled state
2. **Form-level error message** — single message string, not per-field errors (though per-field red borders remain)
3. **DanhHieuField removal** — remove from modal render and remove title validation from hook
4. **NicknameField** — new component, same styling pattern as existing form fields

---

## Project Structure

### New Files

| File | Purpose |
|------|---------|
| `src/components/kudos/write/NicknameField.tsx` | Nickname input for anonymous mode |
| `src/components/kudos/write/__tests__/NicknameField.test.tsx` | Tests for NicknameField |

### Modified Files

| File | Changes |
|------|---------|
| `src/hooks/useWriteKudo.ts` | Add `nickname` state, `formError` state, update validation to include nickname when anonymous, remove title validation, change Gửi behavior |
| `src/hooks/__tests__/useWriteKudo.test.ts` | Update tests for new validation logic |
| `src/components/kudos/write/WriteKudoModal.tsx` | Remove DanhHieuField, add NicknameField (conditional), add error message region, make Gửi always enabled |
| `src/components/kudos/write/__tests__/WriteKudoModal.test.tsx` | Update tests for new structure |
| `src/components/kudos/write/KudoEditor.tsx` | Add character counter (X/1.000) in the helper text row |
| `src/components/kudos/write/__tests__/KudoEditor.test.tsx` | Add tests for character counter |

### Dependencies
None — no new packages needed.

---

## Implementation Approach

### Phase 1: Hook Updates (Foundation)
- Update `useWriteKudo` reducer: add `nickname` field, `formError` string
- Remove `title` from required validation
- Add `nickname` to validation when `isAnonymous` is true
- Add `formError` message: "Bạn cần điền đủ Người nhận, Lời nhắn gửi và Hashtag để gửi Kudos!"
- Update tests first (TDD)

### Phase 2: Character Counter (US2)
- Modify `KudoEditor` to accept `charCount` prop or compute internally
- Add counter display "X/1.000" right-aligned next to helper text
- Strip HTML tags to count plain text characters
- Max 1000 characters
- Tests first

### Phase 3: NicknameField + Anonymous Enhancement (US3)
- Create `NicknameField` component (same pattern as DanhHieuField)
- Modify `AnonymousToggle` area in WriteKudoModal to conditionally render NicknameField
- Wire to `useWriteKudo` nickname state
- Tests first

### Phase 4: Modal Integration (US1)
- Remove DanhHieuField from WriteKudoModal render
- Add error message region (above action bar, below form)
- Change "Gửi" button to always enabled
- On click: validate → if errors, show formError message; if valid, submit
- Update modal tests

### Phase 5: Polish
- Run full test suite
- Build verification
- Visual verification against Figma

---

## Testing Strategy

| Type | Focus | Coverage |
|------|-------|----------|
| Unit | useWriteKudo validation, NicknameField | 80% |
| Unit | Character counter in KudoEditor | 80% |
| Integration | WriteKudoModal error flow | Key flows |

---

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Removing DanhHieuField breaks existing tests | Medium | Update tests in same phase |
| Character count mismatch (HTML vs plain text) | Low | Use same `stripHtmlTags` helper already in hook |
| Tiptap content length enforcement | Low | Counter is display-only; enforce in validation if needed |

---

## Open Questions

- [x] DanhHieuField completely removed? → Yes, per Figma error frame it's gone
- [ ] Should character limit (1000) be enforced or just displayed? → Display-only for now, enforced in validation later
