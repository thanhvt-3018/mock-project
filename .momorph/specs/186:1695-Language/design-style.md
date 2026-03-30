# Design Style: Language Selector

**Frame ID**: `186:1695`
**Frame Name**: `Language`
**Related Frame**: `721:4942` (Dropdown-ngôn ngữ)
**Extracted At**: 2026-03-23

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-dropdown-bg | #00101A | 95% | Dropdown background |
| --color-dropdown-border | #998C5F | 100% | Dropdown border (gold) |
| --color-option-active-bg | rgba(255,234,158,0.15) | 15% | Active option highlight |
| --color-text-locale | #FFFFFF | 100% | Language code text |
| --color-chevron | #FFFFFF | 100% | Chevron down icon |

### Typography

| Token Name | Font Family | Size | Weight | Line Height |
|------------|-------------|------|--------|-------------|
| --text-locale-code | Montserrat | 16px | 700 | 24px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-dropdown-padding | 8px | Internal padding of dropdown |
| --spacing-option-padding | 12px 16px | Padding inside each option |
| --spacing-button-gap | 4px | Gap between flag and text in button |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-dropdown | 12px | Dropdown container (rounded-xl) |
| --radius-flag | 2px | Flag icon border radius |

---

## Component Style Details

### Language Button (in Header)

| Property | Value | CSS |
|----------|-------|-----|
| layout | flex, items-center, gap-1 | `flex items-center gap-1` |
| padding | 8px 16px | `px-4 py-2` |
| background | transparent | `bg-transparent` |
| border-radius | 4px | `rounded` |
| cursor | pointer | `cursor-pointer` |

**Content:**
- Flag icon: 20×14, border-radius 2px
- Locale code: "VN" or "EN", 16px/700 white
- ChevronDownIcon: 20×20, white

**States:**
| State | Changes |
|-------|---------|
| Default | bg-transparent |
| Hover | bg-white/10 |
| Open (dropdown visible) | bg-white/10, chevron rotated 180deg |

---

### Language Dropdown

| Property | Value | CSS |
|----------|-------|-----|
| position | absolute, below button | `absolute top-full right-0 mt-2` |
| width | auto (~120px) | `w-auto min-w-[120px]` |
| background | #00101A / 95% | `bg-[rgba(0,16,26,0.95)]` |
| border | 1px solid #998C5F | `border border-[#998C5F]` |
| border-radius | 12px | `rounded-xl` |
| padding | 8px | `p-2` |
| z-index | 50 | `z-50` |
| overflow | hidden | `overflow-hidden` |

---

### Dropdown Option

| Property | Value | CSS |
|----------|-------|-----|
| layout | flex, items-center, gap-2 | `flex items-center gap-2` |
| padding | 12px 16px | `px-4 py-3` |
| border-radius | 8px | `rounded-lg` |
| cursor | pointer | `cursor-pointer` |

**Content:**
- Flag icon: 24×16 (slightly larger than button flag)
- Locale code: "VN" or "EN", 16px/700 white

**States:**
| State | Changes |
|-------|---------|
| Default | bg-transparent |
| Hover | bg-white/10 |
| Active (current language) | bg-[rgba(255,234,158,0.15)] — gold tint highlight |

---

## Layout Structure (ASCII)

```
Header Bar
┌─────────────────────────────────────────────────────────────┐
│  [...nav...]          [🔔] [🇻🇳 VN ▼] [👤]                 │
│                              │                              │
│                    ┌─ Dropdown (absolute) ─────────────┐    │
│                    │  p-2, rounded-xl, border #998C5F  │    │
│                    │                                    │    │
│                    │  ┌─ Option (active) ─────────────┐│    │
│                    │  │  [🇻🇳] VN    bg: gold/15%     ││    │
│                    │  └──────────────────────────────┘│    │
│                    │                                    │    │
│                    │  ┌─ Option ──────────────────────┐│    │
│                    │  │  [🇬🇧] EN    bg: transparent   ││    │
│                    │  └──────────────────────────────┘│    │
│                    └────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## Flag Icon Specifications

| Flag | Image File | Size (button) | Size (dropdown) |
|------|-----------|---------------|-----------------|
| 🇻🇳 VN | `/assets/flags/vn.png` or inline SVG | 20×14 | 24×16 |
| 🇬🇧 EN | `/assets/flags/en.png` or inline SVG | 20×14 | 24×16 |

---

## Responsive Specifications

### Mobile (< 768px)
| Component | Changes |
|-----------|---------|
| Language button | Text hidden, only flag + chevron shown |
| Dropdown | Same position, same width |

### Desktop (≥ 768px)
| Component | Changes |
|-----------|---------|
| Language button | Flag + text + chevron all visible |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Dropdown | opacity, transform | 150ms | ease-out | Open/close |
| Chevron | transform (rotate) | 150ms | ease-in-out | Toggle |
| Option | background-color | 100ms | ease | Hover |

---

## Implementation Mapping

| Design Element | Tailwind / CSS | React Component |
|----------------|---------------|-----------------|
| Language button | `flex items-center gap-1 px-4 py-2 rounded hover:bg-white/10` | `LanguageSelector` |
| Dropdown | `absolute top-full right-0 mt-2 p-2 rounded-xl border border-[#998C5F] bg-[rgba(0,16,26,0.95)] z-50` | Inside `LanguageSelector` |
| Option (default) | `flex items-center gap-2 px-4 py-3 rounded-lg cursor-pointer hover:bg-white/10` | Inline |
| Option (active) | `bg-[rgba(255,234,158,0.15)]` | Conditional class |
| Flag icon | `w-5 h-3.5` (button) / `w-6 h-4` (dropdown) | Image or SVG component |

---

## Notes

- The language button already exists in `Header.tsx` and `LoginHeader.tsx` as a static "VN" button — this feature makes it functional
- Flag images can be downloaded from Figma assets or use emoji/SVG alternatives
- The dropdown uses the same dark theme as the rest of the header bar
- Gold border (#998C5F) matches the project's accent patterns
- Active state uses the same gold-tint pattern seen in other selected states throughout the app
