# Implementation Plan: Viết Kudo

**Frame**: `520:11602-Viet-Kudo`
**Date**: 2026-03-17
**Spec**: `specs/520:11602-Viet-Kudo/spec.md`

---

## Summary

A modal dialog for composing and sending Kudos to colleagues. The modal includes: recipient search (autocomplete), custom title ("Danh hiệu") input, rich text editor with formatting toolbar (Bold, Italic, Strikethrough, List, Link, Quote), hashtag selection (max 5), image attachments (max 5), anonymous toggle, and submit/cancel actions. This is the primary content creation flow for the Kudos feature.

**Key Decision**: Install Tiptap as the rich text editor library — it's lightweight, extensible, and works well with React 19 / Next.js 15. No existing editor library is in the project.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router)
**Primary Dependencies**: React 19, TailwindCSS 4, Supabase, Zod, **Tiptap (new)**
**Database**: Supabase (PostgreSQL)
**Testing**: Vitest + @testing-library/react + jsdom
**State Management**: Local component state (useState/useReducer)
**API Style**: REST (mock-first, backend not yet built)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] Follows project coding conventions (PascalCase components, camelCase hooks)
- [x] Uses approved libraries and patterns (see Tiptap justification below)
- [x] Adheres to folder structure guidelines (`src/components/kudos/`, `src/hooks/`, `src/types/`)
- [x] Meets security requirements (input sanitization for rich text, file type validation for images)
- [x] Follows testing standards (TDD, Vitest, tests before implementation)

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| New dependency: `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-link` | Rich text editor is a core requirement (Bold, Italic, Strikethrough, List, Link, Quote). No existing capability in the project. | `contentEditable` — too complex to implement formatting toolbar from scratch; would violate YAGNI by building a custom editor when a battle-tested library exists |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based under `src/components/kudos/write/`
- **Styling Strategy**: Tailwind utilities matching design-style.md tokens
- **Data Fetching**: Mock data first (consistent with project pattern). Server-side when APIs ready.
- **Modal Pattern**: Follows existing pattern from `SecretBoxModal.tsx` — React Portal, fixed overlay, keyboard accessible, ARIA attributes
- **Form State**: `useReducer` for complex form state (recipient, title, content, hashtags, images, anonymous, errors, isSubmitting)

### Rich Text Editor

- **Library**: Tiptap (headless, React-compatible)
- **Extensions**: StarterKit (bold, italic, strikethrough, bulletList, orderedList, blockquote), Link
- **Custom Toolbar**: React component with toggle buttons matching design (B, I, S, List, Link, Quote)
- **Mention**: `@tiptap/extension-mention` for "@" mentions (P2, can be deferred)

### Integration Points

- **Existing**: `KudosInputBar` (trigger) → `WriteKudoModal` (new)
- **Existing**: `CloseIcon` (Hủy button), `PencilIcon` (input bar)
- **Existing**: Zod for form validation schemas
- **Existing**: `KudoPost`, `UserInfo`, `Hashtag` types from `src/types/kudos.ts`
- **New Icons Needed**: `SendIcon`, `BoldIcon`, `ItalicIcon`, `StrikethroughIcon`, `ListOrderedIcon`, `LinkIcon` (exists), `QuoteIcon`

---

## Project Structure

### Documentation

```text
.momorph/specs/520:11602-Viet-Kudo/
├── spec.md              # Feature specification
├── design-style.md      # Design tokens and component specs
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### Source Code (New Files)

```text
src/
├── components/
│   ├── kudos/
│   │   ├── write/                          # Write Kudo feature
│   │   │   ├── WriteKudoModal.tsx          # Modal container (Portal, overlay, ARIA)
│   │   │   ├── RecipientField.tsx          # Search/select recipient (autocomplete)
│   │   │   ├── DanhHieuField.tsx           # Title input with helper text
│   │   │   ├── KudoEditor.tsx              # Rich text editor (Tiptap wrapper)
│   │   │   ├── EditorToolbar.tsx           # Formatting toolbar buttons
│   │   │   ├── HashtagField.tsx            # Hashtag chips + add button
│   │   │   ├── ImageAttachment.tsx         # Image upload + thumbnails
│   │   │   ├── AnonymousToggle.tsx         # Checkbox for anonymous send
│   │   │   └── __tests__/                  # All tests for write feature
│   │   │       ├── WriteKudoModal.test.tsx
│   │   │       ├── RecipientField.test.tsx
│   │   │       ├── DanhHieuField.test.tsx
│   │   │       ├── KudoEditor.test.tsx
│   │   │       ├── EditorToolbar.test.tsx
│   │   │       ├── HashtagField.test.tsx
│   │   │       ├── ImageAttachment.test.tsx
│   │   │       └── AnonymousToggle.test.tsx
│   ├── ui/icons/
│   │   ├── SendIcon.tsx                    # Send arrow icon
│   │   ├── BoldIcon.tsx                    # Bold "B" icon
│   │   ├── ItalicIcon.tsx                  # Italic "I" icon
│   │   ├── StrikethroughIcon.tsx           # Strikethrough "S" icon
│   │   ├── ListOrderedIcon.tsx             # Numbered list icon
│   │   └── QuoteIcon.tsx                   # Blockquote icon
├── hooks/
│   └── useWriteKudo.ts                     # Form state management hook
├── types/
│   └── kudos.ts                            # Add WriteKudoFormData type (extend existing)
└── data/
    └── mock-kudos.ts                       # Add mock users for search, mock hashtags
```

### Modified Files

| File | Changes |
|------|---------|
| `src/components/kudos/KudosInputBar.tsx` | Add onClick → open WriteKudoModal |
| `src/components/kudos/KudosSearchBar.tsx` | May need similar trigger logic |
| `src/app/kudos/page.tsx` | Import and render WriteKudoModal with open state |
| `src/types/kudos.ts` | Add `WriteKudoFormData`, `WriteKudoPayload` interfaces |
| `src/data/mock-kudos.ts` | Add mock user search results, mock submit handler |
| `package.json` | Add Tiptap dependencies |

### Dependencies to Add

| Package | Version | Purpose |
|---------|---------|---------|
| `@tiptap/react` | ^2.x | React bindings for Tiptap editor |
| `@tiptap/starter-kit` | ^2.x | Core extensions (bold, italic, strike, list, blockquote) |
| `@tiptap/extension-link` | ^2.x | Link insertion/editing |

---

## Implementation Strategy

### Phase Breakdown

1. **Phase 1 — Setup**: Install Tiptap, create icon components, extend types
2. **Phase 2 — Foundation**: Modal shell (Portal + overlay + keyboard), form state hook
3. **Phase 3 — US1+US7 (P1)**: Core form — modal title, recipient field, danh hiệu field, submit/cancel buttons with validation
4. **Phase 4 — US3 (P1)**: Rich text editor with toolbar (Tiptap integration)
5. **Phase 5 — US4 (P1)**: Hashtag field (chips, add/remove, max 5)
6. **Phase 6 — US5 (P2)**: Image attachment (upload, thumbnails, delete, max 5)
7. **Phase 7 — US6 (P2)**: Anonymous toggle checkbox
8. **Phase 8 — US2 (P1)**: Recipient search autocomplete (mock data)
9. **Phase 9 — Polish**: Page integration, responsive, accessibility, visual verification

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Tiptap SSR compatibility | Low | High | Use `"use client"` for editor component; lazy-load with `dynamic()` if needed |
| Rich text XSS | Medium | High | Sanitize HTML output with DOMPurify or Tiptap's built-in sanitization |
| Image upload size | Low | Medium | Client-side file size check before preview; max 5MB per image |
| Form state complexity | Medium | Medium | Use `useReducer` with typed actions for predictable state transitions |

### Estimated Complexity

- **Frontend**: High (rich text editor, multiple form fields, validation, file handling)
- **Backend**: Low (mock-first, API integration deferred)
- **Testing**: Medium (Tiptap requires special test setup, file input mocking)

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: Modal open/close, form field validation, submit flow
- [x] **User workflows**: Compose Kudo end-to-end (fill all fields → submit → modal closes)
- [ ] **External dependencies**: Deferred (mock APIs)
- [ ] **Data layer**: Deferred (mock data)

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Form validation, submit enable/disable, error display |
| Service ↔ Service | No | Deferred to API integration |
| App ↔ External API | No | Mock data phase |
| Cross-platform | Yes | Responsive modal on mobile/tablet/desktop |

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| User search API | Mock data in `mock-kudos.ts` | Backend not built yet |
| Hashtag list | Mock data | Backend not built yet |
| Image upload | Local FileReader preview | No upload endpoint yet |
| Tiptap editor | Real (in jsdom) | Need to test actual formatting behavior |

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Core form validation | 90%+ | High |
| Modal open/close/keyboard | 85%+ | High |
| Toolbar formatting | 75%+ | Medium |
| Image/hashtag management | 80%+ | Medium |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved (7 user stories, 11 FRs)
- [x] `design-style.md` complete (all tokens, layout, components)
- [ ] Tiptap installed via `yarn add @tiptap/react @tiptap/starter-kit @tiptap/extension-link`

### External Dependencies

- Tiptap (open source, MIT license)
- No backend APIs needed for Phase 1 (mock-first)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order

---

## Notes

- The modal uses a **warm cream background (#FFF8E1)** — different from the dark page theme. All text inside is dark (#00101A).
- The "Tiêu chuẩn cộng đồng" link in the toolbar is a community guidelines reference — can be a simple `<a>` tag for now.
- Recipient search (US2) is deferred to Phase 8 because it requires the most complex UX (autocomplete dropdown). In early phases, a simple text input with mock selection is sufficient.
- The `@` mention feature (spec FR5) depends on Tiptap's mention extension — consider adding `@tiptap/extension-mention` in Phase 8.
- The existing `KudosInputBar` and `KudosSearchBar` both need to trigger the modal. The modal state should live in the `KudosPage` or a shared parent.
