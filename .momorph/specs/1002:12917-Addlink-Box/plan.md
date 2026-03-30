# Implementation Plan: Addlink Box

**Frame**: `1002:12917-Addlink-Box`
**Date**: 2026-03-07
**Spec**: `specs/1002:12917-Addlink-Box/spec.md`

---

## Summary

Build a modal dialog component for adding hyperlinks in a content editor. Users enter display text and URL, with real-time validation and save/cancel actions. This is a purely client-side component with no API dependencies — data is passed back to the parent via callback props.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js (App Router)
**Primary Dependencies**: React 19, TailwindCSS 4, Zod
**Database**: N/A (client-side only)
**Testing**: Vitest (unit), React Testing Library (integration)
**State Management**: Local React state (useState)
**API Style**: N/A (callback props)

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] **I. Clean Code**: Single-responsibility component, clear props interface, no unnecessary abstractions
- [x] **II. Test-First**: Validation schema tests first, then component integration tests
- [x] **III. Responsive**: Mobile/tablet/desktop breakpoints defined in design-style.md
- [x] **IV. Security**: Input sanitization via Zod, URL format validation (http/https only)
- [x] **V. Type Safety**: All props, state, LinkData typed; Zod schema for runtime validation

**Violations**: None

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Single `AddLinkDialog` client component with internal `FormField` sub-component
- **Styling Strategy**: TailwindCSS utility classes matching design-style.md tokens exactly
- **Validation**: Zod schema (`linkDataSchema`) for both field validation and type inference
- **State**: Local `useState` for form fields, errors, and submission state — no global state needed
- **Icons**: Icon components (CloseIcon, LinkIcon) as React functional components

### Component Hierarchy

```
<AddLinkDialog isOpen onSave onCancel>
  ├── Backdrop overlay
  └── Dialog panel
      ├── <h2> Title
      ├── <FormField label="Nội dung"> → <input type="text">
      ├── <FormField label="URL"> → <input type="url">
      └── Button group
          ├── <Button variant="cancel"> Hủy + CloseIcon
          └── <Button variant="primary"> Lưu + LinkIcon
```

### Validation Strategy

```typescript
// Zod schema
const linkTextSchema = z.string()
  .min(1, "This field is required.")
  .max(100, "Text must not exceed 100 characters.")
  .refine(v => v.trim().length > 0, "Please enter valid text content.");

const linkUrlSchema = z.string()
  .min(1, "This field is required.")
  .min(5, "URL must be at least 5 characters.")
  .max(2048, "URL must not exceed 2048 characters.")
  .regex(/^https?:\/\//, "Please enter a valid URL (e.g. https://example.com).");
```

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/1002:12917-Addlink-Box/
├── spec.md              # Feature specification
├── design-style.md      # Visual design specs
├── plan.md              # This file
└── tasks.md             # Task breakdown (next step)
```

### Source Code (new files)

| File | Purpose |
|------|---------|
| `src/types/link.ts` | LinkData type and Zod validation schemas |
| `src/components/addlink/AddLinkDialog.tsx` | Main dialog component |
| `src/components/addlink/FormField.tsx` | Reusable labeled input field |
| `src/components/ui/icons/CloseIcon.tsx` | Close (X) icon component |
| `src/components/ui/icons/LinkIcon.tsx` | Link icon component |

### Modified Files

| File | Changes |
|------|---------|
| `src/app/layout.tsx` | Add Montserrat font import (if not already loaded) |

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `zod` | ^3.x | Runtime validation for form fields |

> **Note**: Check if `zod` is already installed before adding. No other new dependencies needed.

---

## Implementation Strategy

### Phase 1: Foundation (Types & Validation)

**Goal**: Establish type definitions and validation logic — these are tested first per TDD.

1. Define `LinkData` type in `src/types/link.ts`
2. Define `AddLinkDialogProps` type
3. Create Zod schemas for text and URL validation
4. Write unit tests for all validation rules:
   - Required field (empty string)
   - Whitespace-only text
   - Min/max length boundaries
   - URL format (http/https)
   - Valid inputs (happy paths)

### Phase 2: Core UI (US1 — Add a Valid Link)

**Goal**: Build the dialog component with working save flow.

1. Create icon components (CloseIcon, LinkIcon)
2. Create `FormField` component (label + input + error message)
3. Create `AddLinkDialog` component with:
   - Dialog container with backdrop
   - Title, two form fields, button group
   - Controlled inputs wired to state
   - Save handler: validate → show errors or call `onSave`
   - Cancel handler: call `onCancel`
4. Apply exact Tailwind classes from design-style.md implementation mapping
5. Write integration tests:
   - Render dialog, fill valid data, click Save → `onSave` called with correct data
   - Dialog renders all elements correctly

### Phase 3: Validation UX (US2 — Validation Feedback)

**Goal**: Wire up real-time validation and error display.

1. Add blur validation on each input field
2. Display error messages below inputs with `aria-live="polite"`
3. Style error state (red border) on invalid inputs
4. Write tests for each validation error scenario (6 scenarios from spec)

### Phase 4: Button States & Cancel (US3 + US4)

**Goal**: Save button disable/enable logic, cancel behavior, loading state.

1. Implement Save button disabled state (when fields empty/invalid)
2. Implement loading indicator on Save button during submission
3. Ensure Cancel discards all data and closes dialog
4. Write tests:
   - Save disabled on open
   - Save enables when both fields valid
   - Save disables when field cleared
   - Cancel closes without saving
   - Loading state during async onSave

### Phase 5: Polish (Responsive, Accessibility, Transitions)

**Goal**: Responsive layout, keyboard navigation, animations.

1. Add responsive Tailwind classes per design-style.md:
   - Mobile: column layout, full-width buttons
   - Tablet/Desktop: row layout as designed
2. Implement focus trap within dialog
3. ESC key closes dialog
4. Tab order: Text → URL → Cancel → Save
5. Label `htmlFor`/`id` associations
6. Add CSS transitions (150-200ms) for dialog open/close, input focus, button hover

---

## Testing Strategy

| Type | Focus | Tools |
|------|-------|-------|
| Unit | Zod validation schemas (all rules & boundaries) | Vitest |
| Integration | Dialog component render, form flow, save/cancel callbacks | Vitest + React Testing Library |
| Accessibility | Focus trap, keyboard nav, ARIA attributes | React Testing Library + jest-axe (optional) |

### Key Test Scenarios

1. **Validation**: 8+ test cases covering all error messages and boundary values
2. **Save flow**: Valid data → onSave called → dialog closes
3. **Cancel flow**: Data entered → Cancel → onCancel called, data discarded
4. **Button states**: Disabled ↔ Enabled transitions
5. **Loading**: Async onSave shows loading, prevents double-click
6. **Accessibility**: Labels, ARIA, keyboard navigation

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Montserrat font not loaded | Medium | Medium | Check layout.tsx; add Google Fonts import if missing |
| Zod not installed | Low | Low | Check package.json; install if needed |
| Parent component not ready | Medium | Low | Design clear props interface; test with mock parent |
| Focus trap complexity | Low | Medium | Use native `<dialog>` element which has built-in focus management |

---

## Estimated Complexity

- **Frontend**: Low-Medium (single component, local state, no API)
- **Testing**: Medium (many validation scenarios to cover)
- **Styling**: Low-Medium (pixel-perfect from design-style.md)

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved
- [x] `design-style.md` complete with all visual specs
- [ ] Montserrat font available in the project
- [ ] Zod package installed

### External Dependencies

- None (purely client-side component)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following TDD: validation tests → validation code → component tests → component code

---

## Notes

- Vietnamese text labels ("Thêm đường dẫn", "Nội dung", "Hủy", "Lưu") MUST remain as-is per Figma design
- Consider using native `<dialog>` element for built-in modal behavior (backdrop, focus trap, ESC close)
- No backend API needed — this is entirely a frontend component
- The dialog is designed as a reusable component that any parent can invoke with `isOpen`, `onSave`, `onCancel` props
