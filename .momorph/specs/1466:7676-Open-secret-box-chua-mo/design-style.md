# Design Style: Open Secret Box - Chưa Mở

**Frame ID**: `1466:7676`
**Frame Name**: `Open secret box- chưa mở`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Extracted At**: 2026-03-10

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-modal-bg | #00101A | 100% | Modal background |
| --color-overlay | rgba(0, 0, 0, 0.7) | 70% | Backdrop overlay |
| --color-gold-primary | #FFEA9E | 100% | Title text, count number |
| --color-white | #FFFFFF | 100% | Body text, labels |
| --color-divider | #2E3940 | 100% | Horizontal dividers |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-modal-title | Montserrat | 25.46px (~26px) | 700 | 31.82px (~32px) | 0px |
| --text-instruction | Montserrat | 12.73px (~13px) | 700 | 19.09px (~20px) | 0.4px |
| --text-count-number | Montserrat | 28.64px (~29px) | 700 | 35px | 0px |
| --text-count-label | Montserrat | 12.73px (~13px) | 700 | 19.09px (~20px) | 0.4px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-modal-px | 12.73px (~13px) | Modal horizontal padding |
| --spacing-modal-py | 23.87px (~24px) | Modal vertical padding |
| --spacing-content-gap | 22.28px (~22px) | Gap between modal sections |
| --spacing-count-gap | 6.36px (~6px) | Gap between count label and number |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-modal | 12.73px (~13px) | Modal container corners |
| --border-divider | 1px solid #2E3940 | Section dividers |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-modal | 0 25px 50px rgba(0,0,0,0.5) | Modal elevation shadow |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| modal-width | 651.55px (~652px) | Design width |
| modal-height | 822.59px (~823px) | Design height |
| max-width | 90vw | Responsive cap |
| padding | 24px 13px | Vertical / Horizontal |
| border-radius | 13px | Rounded corners |

### Layout Structure (ASCII)

```
┌──────────────────────────────────────────────────────┐
│  Overlay (100vw × 100vh, bg: rgba(0,0,0,0.7))        │
│                                                       │
│  ┌─────────────────────────────────────────────────┐  │
│  │  Modal (652×823px, bg: #00101A, radius: 13px)    │  │
│  │  padding: 24px 13px, flex-col, gap: 22px         │  │
│  │                                                   │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │  Title Bar (626×31px, flex-row)              │  │  │
│  │  │  "KHÁM PHÁ SECRET BOX CỦA BẠN"    [×]      │  │  │
│  │  │  (26px, 700, gold)           (19×19, white)  │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  │                                                   │  │
│  │  ──────────────── divider (#2E3940) ────────────  │  │
│  │                                                   │  │
│  │  "Click vào box để mở" (13px, 700, white, center)│  │
│  │                                                   │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │  Gift Box Image (557×557px)                  │  │  │
│  │  │  ┌─────────────────────────────────────────┐ │  │  │
│  │  │  │  Box image (558×558px)                   │ │  │  │
│  │  │  │  Sparkle effect overlay (547×547px)      │ │  │  │
│  │  │  └─────────────────────────────────────────┘ │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  │                                                   │  │
│  │  ──────────────── divider (#2E3940) ────────────  │  │
│  │                                                   │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │  Remaining Count (174×35px, flex-row, gap:6) │  │  │
│  │  │  "Secretbox chưa mở" (13px, white)  "05"    │  │  │
│  │  │                                    (29px,gold)│  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  │                                                   │  │
│  └─────────────────────────────────────────────────┘  │
│                                                       │
└──────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Modal Container

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 1466:7676 | — |
| width | 651.55px | `width: 652px; max-width: 90vw` |
| height | auto (content-driven) | `height: auto` |
| padding | 24px 13px | `padding: 24px 13px` |
| background | #00101A | `background-color: #00101A` |
| border-radius | 13px | `border-radius: 13px` |
| display | flex column | `display: flex; flex-direction: column` |
| gap | 22px | `gap: 22px` |
| align-items | center | `align-items: center` |

---

### Title Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 1466:7677 | — |
| width | 626px (100% of modal content) | `width: 100%` |
| display | flex row | `display: flex; justify-content: space-between; align-items: center` |

**Title Text "KHÁM PHÁ SECRET BOX CỦA BẠN":**

| Property | Value |
|----------|-------|
| **Node ID** | 1466:7678 |
| font | Montserrat, 26px, 700 |
| line-height | 32px |
| color | #FFEA9E |
| text-align | center |

**Close Button (×):**

| Property | Value |
|----------|-------|
| **Node ID** | 1466:7679 |
| size | 19×19px |
| component | MM_MEDIA_Close (Instance, componentSetId: 178:1020) |
| color | white (currentColor) |
| cursor | pointer |

**States:**
| State | Changes |
|-------|---------|
| Default | opacity: 1 |
| Hover | opacity: 0.7 |

---

### Dividers

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | 1466:7680, 1466:7688 | — |
| width | 626px (100%) | `width: 100%` |
| height | 1px | `height: 1px` |
| background | #2E3940 | `background-color: #2E3940` |

---

### Instruction Text

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 1466:7683 | — |
| text | "Click vào box để mở" | — |
| font | Montserrat, 13px, 700 | `font-size: 13px; font-weight: 700` |
| line-height | 20px | `line-height: 20px` |
| letter-spacing | 0.4px | `letter-spacing: 0.4px` |
| color | #FFFFFF | `color: white` |
| text-align | center | `text-align: center` |
| visibility | Hidden when remaining count = 0 | Conditional render |

---

### Gift Box Image Area

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 1466:7684 | — |
| width | 557px | `width: 557px; max-width: 100%` |
| height | 557px | `aspect-ratio: 1/1` |
| cursor | pointer (when clickable) | `cursor: pointer` |

**Box Image:**

| Property | Value |
|----------|-------|
| **Node ID** | 1466:7686 |
| name | MM_MEDIA_box quà chưa mở |
| size | 558×558px, aspect-ratio 1:1 |
| type | Media asset (needs Figma download) |

**Sparkle Effect Overlay:**

| Property | Value |
|----------|-------|
| **Node ID** | 1466:7685 |
| name | MM_MEDIA_hiệu ứng box quà |
| size | 547×547px |
| type | Media asset overlay (needs Figma download) |

**States:**
| State | Changes |
|-------|---------|
| Default | cursor: pointer |
| Hover | transform: scale(1.02); filter: brightness(1.1) |
| Disabled (count=0) | cursor: not-allowed; opacity: 0.5 |
| Loading | cursor: wait; pointer-events: none |

---

### Remaining Count Section

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 1466:7689 | — |
| display | flex row | `display: flex; align-items: center; gap: 6px` |
| width | 174px | — |

**Label "Secretbox chưa mở":**

| Property | Value |
|----------|-------|
| **Node ID** | 1466:7692 |
| font | Montserrat, 13px, 700 |
| line-height | 20px |
| letter-spacing | 0.4px |
| color | #FFFFFF |

**Count Number "05":**

| Property | Value |
|----------|-------|
| **Node ID** | 1466:7693 |
| font | Montserrat, 29px, 700 |
| line-height | 35px |
| color | #FFEA9E |
| format | Zero-padded 2 digits (e.g., "05", "00") |

---

## Component Hierarchy with Styles

```
Overlay (fixed, inset-0, bg: rgba(0,0,0,0.7), z-50, flex, items-center, justify-center)
└── Modal (652px, bg: #00101A, rounded-xl, p-6, flex-col, gap-5.5, shadow-2xl)
    ├── Title Bar (w-full, flex, justify-between, items-center)
    │   ├── Title Text (26px, 700, #FFEA9E, text-center, flex-1)
    │   └── Close Button (19×19, white, cursor-pointer, hover:opacity-70)
    ├── Divider (w-full, h-px, bg-[#2E3940])
    ├── Instruction Text (13px, 700, white, text-center) — hidden when count=0
    ├── Gift Box Area (557×557, cursor-pointer, relative)
    │   ├── Box Image (558×558, absolute, media asset)
    │   └── Sparkle Effect (547×547, absolute, pointer-events-none)
    ├── Divider (w-full, h-px, bg-[#2E3940])
    └── Remaining Count (flex-row, items-center, gap-1.5, justify-center)
        ├── Label "Secretbox chưa mở" (13px, 700, white)
        └── Number "05" (29px, 700, #FFEA9E)
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 767px |
| Tablet | 768px | 1023px |
| Desktop | 1024px | ∞ |

### Responsive Changes

#### Mobile (< 768px)

| Component | Changes |
|-----------|---------|
| Modal | max-width: 90vw, height: auto |
| Gift Box Image | width: 100%, maintain aspect-ratio 1:1 |
| Title | font-size: 20px |
| Padding | 16px 12px |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Modal | max-width: 652px |
| All components | As designed (default) |

#### Desktop (≥ 1024px)

| Component | Changes |
|-----------|---------|
| All components | As designed (default) |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| CloseIcon (×) | 19×19 | #FFFFFF | Modal close button |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Modal overlay | opacity | 200ms | ease-out | Open/Close |
| Modal container | opacity, transform (scale) | 200ms | ease-out | Open/Close |
| Gift Box | transform (scale), filter (brightness) | 200ms | ease-in-out | Hover |
| Close Button | opacity | 150ms | ease-in-out | Hover |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS | React Component |
|----------------|---------------|----------------|-----------------|
| Overlay | — | `fixed inset-0 z-50 bg-black/70 flex items-center justify-center` | `<SecretBoxModal />` (client) |
| Modal | 1466:7676 | `w-[652px] max-w-[90vw] bg-[#00101A] rounded-xl p-6 flex flex-col gap-[22px]` | `<SecretBoxModal />` |
| Title | 1466:7678 | `text-[26px] font-bold text-[#FFEA9E] text-center` | Part of modal |
| Close | 1466:7679 | `w-[19px] h-[19px] cursor-pointer hover:opacity-70` | `<CloseIcon />` |
| Divider | 1466:7680 | `w-full h-px bg-[#2E3940]` | `<hr />` |
| Instruction | 1466:7683 | `text-[13px] font-bold text-white text-center tracking-[0.4px]` | Conditional text |
| Box Area | 1466:7684 | `w-[557px] max-w-full aspect-square cursor-pointer relative` | `<SecretBoxImage />` (client) |
| Count Label | 1466:7692 | `text-[13px] font-bold text-white tracking-[0.4px]` | Part of count section |
| Count Number | 1466:7693 | `text-[29px] font-bold text-[#FFEA9E]` | Dynamic value |

---

## Notes

- All colors should use CSS variables for theming support
- Prefer Tailwind utility classes (project uses TailwindCSS 4.x)
- All icons **MUST BE** Icon Components (not SVG files or img tags)
- CloseIcon already exists in the project at `src/components/ui/icons/CloseIcon.tsx`
- Font: Montserrat loaded via Google Fonts (next/font with Vietnamese subset)
- Gift box image and sparkle effect are media assets that must be downloaded from Figma
- The modal should be rendered as a React portal for proper stacking context
- The count format is zero-padded to 2 digits: use `.toString().padStart(2, "0")`
