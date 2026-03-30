# Implementation Plan: Language Selector

**Frame**: `186:1695-Language`
**Spec**: `spec.md`
**Created**: 2026-03-23

---

## Constitution Compliance

| Requirement | Constitution Rule | Status |
|-------------|-------------------|--------|
| TypeScript | Strict mode | ✅ Compliant |
| Components | "use client" for interactive | ✅ Compliant |
| Testing | TDD mandatory | ✅ Planned |
| Icons | React components | ✅ Flag images as Image components |

---

## Architecture Decisions

### Frontend

- **Standalone `LanguageSelector` component** — "use client", replaces the static "VN" button in both `Header.tsx` and `LoginHeader.tsx`
- **No i18n library for MVP** — This project uses mock data, so actual text translation is deferred. The component switches locale state and persists it, but full text translation (next-intl) is out of scope
- **Cookie-based persistence** — Set `NEXT_LOCALE` cookie on language change, read on mount
- **Simple approach**: Component manages its own dropdown state + reads/writes locale cookie. No global context needed for MVP since text translation is deferred

### Key Design Decisions

1. **Single reusable component** — `LanguageSelector` works in both Header and LoginHeader
2. **Flag assets** — Download VN and EN flag images from Figma to `public/assets/flags/`
3. **No URL-based routing** — Since there's no actual i18n content yet, just store preference in cookie
4. **Dropdown pattern** — Same click-outside + Escape close pattern used by FilterDropdown and HashtagField

---

## Project Structure

### New Files

| File | Purpose |
|------|---------|
| `src/components/ui/LanguageSelector.tsx` | Reusable language dropdown component |
| `src/components/ui/__tests__/LanguageSelector.test.tsx` | Tests |
| `public/assets/flags/vn.png` | Vietnamese flag icon |
| `public/assets/flags/en.png` | UK/English flag icon |

### Modified Files

| File | Changes |
|------|---------|
| `src/components/layout/Header.tsx` | Replace static "VN" button with `<LanguageSelector />` |
| `src/components/login/LoginHeader.tsx` | Replace static "VN" button with `<LanguageSelector />` |

### Dependencies
None — no new packages.

---

## Implementation Approach

### Phase 0: Asset Preparation
- Download VN and EN flag images from Figma assets
- Place in `public/assets/flags/`

### Phase 1: Foundation
- Create `LanguageSelector` component with:
  - Button showing current flag + locale code + ChevronDownIcon
  - Dropdown with VN and EN options
  - Active state highlighting
  - Click-outside and Escape to close
  - Cookie read/write for persistence

### Phase 2: Integration (US1 + US2)
- Replace static button in `Header.tsx`
- Replace static button in `LoginHeader.tsx`

### Phase 3: Polish
- Responsive: hide text on mobile, show only flag + chevron
- Chevron rotation animation on open
- Accessibility: aria-expanded, aria-haspopup, role="menu"
- Run tests + build

---

## Testing Strategy

| Type | Focus | Coverage |
|------|-------|----------|
| Unit | LanguageSelector rendering, dropdown open/close, option selection, cookie persistence | 80% |

---

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Cookie not persisting across pages | Low | Use `document.cookie` with path=/ |
| Flag images not loading | Low | Use fallback text-only display |
| Full i18n needed later | Medium | Component is ready — just wire to next-intl when content translation is added |

---

## Notes

- Both Header and LoginHeader currently have hardcoded "VN" buttons — this replaces both with the same component
- The dropdown follows the same dark-theme pattern as the rest of the header (bg rgba(0,16,26,0.95), gold border)
- For MVP, changing language only updates the button display and cookie — actual page text translation is a future enhancement
- Flag images should be small (24×16 or similar) PNG files
