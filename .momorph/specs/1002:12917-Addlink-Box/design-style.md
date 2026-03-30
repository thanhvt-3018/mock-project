# Design Style: Addlink Box

**Frame ID**: `1002:12917`
**Frame Name**: `Addlink Box`
**Extracted At**: 2026-03-06

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-dialog-bg | #FFF8E1 | 100% | Dialog background `rgba(255, 248, 225, 1)` |
| --color-text-primary | #00101A | 100% | Title, labels, button text `rgba(0, 16, 26, 1)` |
| --color-input-bg | #FFFFFF | 100% | Input field background |
| --color-border | #998C5F | 100% | Input borders, cancel button border |
| --color-save-btn | #FFEA9E | 100% | Save button background `rgba(255, 234, 158, 1)` |
| --color-cancel-btn-bg | rgba(255, 234, 158, 0.10) | 10% | Cancel button background |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-dialog-title | Montserrat | 32px | 700 | 40px | 0px |
| --text-label | Montserrat | 22px | 700 | 28px | 0px |
| --text-button-cancel | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-button-save | Montserrat | 22px | 700 | 28px | 0px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-dialog-padding | 40px | Dialog internal padding |
| --spacing-section-gap | 32px | Gap between title, fields, buttons |
| --spacing-field-gap | 16px | Gap between label and input within a field row |
| --spacing-button-gap | 24px | Gap between cancel and save buttons |
| --spacing-input-padding | 16px 24px | Input internal padding |
| --spacing-cancel-padding | 16px 40px | Cancel button padding |
| --spacing-save-padding | 16px | Save button padding |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-dialog | 24px | Dialog container |
| --radius-input | 8px | Input fields |
| --radius-save-btn | 8px | Save button |
| --radius-cancel-btn | 4px | Cancel button (from border-radius in styles) |
| --border-input | 1px solid #998C5F | Input field border |
| --border-cancel | 1px solid #998C5F | Cancel button border |

### Shadows

No shadows defined in this dialog.

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 752px | Fixed dialog width |
| height | 388px | Fixed dialog height |
| padding | 40px | All sides |
| border-radius | 24px | Rounded corners |
| background | #FFF8E1 | Warm yellow |

### Flex Layout

| Property | Value | Notes |
|----------|-------|-------|
| display | flex | Main layout |
| flex-direction | column | Vertical stack |
| gap | 32px | Between sections |
| align-items | flex-start | Left-aligned children |

### Layout Structure (ASCII)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Dialog Container (752×388px, padding: 40px, border-radius: 24px)          │
│  bg: #FFF8E1, flex-col, gap: 32px                                          │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │  Title: "Thêm đường dẫn" (672×40px)                                │    │
│  │  font: Montserrat 32px/40px bold, color: #00101A                    │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                             │
│  ┌──────────┐ ┌───────────────────────────────────────────────────────┐     │
│  │  Label   │ │  Text Input (flex: 1, h: 56px)                        │     │
│  │  "Nội    │ │  padding: 16px 24px, border: 1px #998C5F              │     │
│  │   dung"  │ │  border-radius: 8px, bg: #FFF                         │     │
│  │  107×28  │ └───────────────────────────────────────────────────────┘     │
│  └──────────┘  gap: 16px between label and input                           │
│                                                                             │
│  ┌──────────┐ ┌───────────────────────────────────────────────────────┐     │
│  │  Label   │ │  URL Input (flex: 1, h: 56px)                         │     │
│  │  "URL"   │ │  padding: 16px 24px, border: 1px #998C5F              │     │
│  │  47×28   │ │  border-radius: 8px, bg: #FFF                         │     │
│  └──────────┘ └───────────────────────────────────────────────────────┘     │
│                                                                             │
│  ┌─────────────┐ ┌───────────────────────────────────────────────────┐     │
│  │ Cancel Btn  │ │  Save Button (502×60px)                            │     │
│  │ "Hủy" + X   │ │  "Lưu" + link icon                                │     │
│  │ 146×60px    │ │  bg: #FFEA9E, radius: 8px, flex-center             │     │
│  │ border:     │ └───────────────────────────────────────────────────┘     │
│  │ 1px #998C5F │  gap: 24px between buttons                               │
│  └─────────────┘                                                            │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Dialog Title (A)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I1002:12682;1002:12500 | - |
| width | 672px | `width: 672px` |
| height | 40px | `height: 40px` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 32px | `font-size: 32px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 40px | `line-height: 40px` |
| color | #00101A | `color: #00101A` |
| text-align | left | `text-align: left` |

---

### Text Field Row (B)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I1002:12682;1002:12501 | - |
| width | 672px | `width: 672px` |
| height | 56px | `height: 56px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| gap | 16px | `gap: 16px` |

---

### Text Label (B.1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I1002:12682;1002:12502 | - |
| width | 107px | `width: 107px` |
| height | 28px | `height: 28px` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #00101A | `color: #00101A` |
| text-align | center | `text-align: center` |
| text | "Nội dung" | - |

---

### Text Input (B.2)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I1002:12682;1002:12503 | - |
| width | flex: 1 0 0 | `flex: 1 0 0` |
| height | 56px | `height: 56px` |
| padding | 16px 24px | `padding: 16px 24px` |
| background | #FFFFFF | `background: #FFFFFF` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 8px | `border-radius: 8px` |

**States:**
| State | Changes |
|-------|---------|
| Default | border: 1px solid #998C5F, bg: #FFF |
| Focus | border highlight (accent color) |
| Error | border-color: error red |

---

### URL Field Row (C)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I1002:12682;1002:12652 | - |
| width | 672px | `width: 672px` |
| height | 56px | `height: 56px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| gap | 16px | `gap: 16px` |

---

### URL Label (C.1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I1002:12682;1002:12653 | - |
| width | 47px | `width: 47px` |
| height | 28px | `height: 28px` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #00101A | `color: #00101A` |
| text | "URL" | - |

---

### URL Input (C.2)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I1002:12682;1002:12654 | - |
| width | flex: 1 0 0 | `flex: 1 0 0` |
| height | 56px (inherited) | `height: 56px` |
| padding | 16px 24px | `padding: 16px 24px` |
| background | #FFFFFF | `background: #FFFFFF` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 8px | `border-radius: 8px` |

**States:**
| State | Changes |
|-------|---------|
| Default | border: 1px solid #998C5F, bg: #FFF |
| Focus | border highlight (accent color) |
| Error | border-color: error red |

---

### Button Group (D)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I1002:12682;1002:12543 | - |
| width | 672px | `width: 672px` |
| height | 60px | `height: 60px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| gap | 24px | `gap: 24px` |
| align-items | flex-start | `align-items: flex-start` |

---

### Cancel Button (D.1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I1002:12682;1002:12544 | - |
| width | auto (146px rendered) | `width: auto` |
| height | 60px (stretch) | `align-self: stretch` |
| padding | 16px 40px | `padding: 16px 40px` |
| background | rgba(255, 234, 158, 0.10) | `background: rgba(255, 234, 158, 0.10)` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 4px | `border-radius: 4px` |
| gap | 8px | `gap: 8px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| font-family | Montserrat | `font-family: 'Montserrat'` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| letter-spacing | 0.15px | `letter-spacing: 0.15px` |
| color | #00101A | `color: #00101A` |
| icon | Close (X) 24×24px | After text |

**States:**
| State | Changes |
|-------|---------|
| Default | As described above |
| Hover | Slightly darker background |
| Active | Pressed state |

---

### Save Button (D.2)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I1002:12682;1002:12545 | - |
| width | 502px | `width: 502px` |
| height | 60px | `height: 60px` |
| padding | 16px | `padding: 16px` |
| background | #FFEA9E | `background: #FFEA9E` |
| border | none | `border: none` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |
| gap | 8px | `gap: 8px` |
| font-family | Montserrat | `font-family: 'Montserrat'` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #00101A | `color: #00101A` |
| icon | Link 24×24px | After text |

**States:**
| State | Changes |
|-------|---------|
| Default | bg: #FFEA9E |
| Hover | Slightly darker yellow |
| Disabled | Reduced opacity, cursor: not-allowed |
| Loading | Show spinner, disable click |

---

## Component Hierarchy with Styles

```
Dialog (bg: #FFF8E1, radius: 24px, p: 40px, flex-col, gap: 32px)
├── Title "Thêm đường dẫn" (672×40, Montserrat 32px/40px 700, #00101A)
│
├── Text Field Row (672×56, flex-row, items-center, gap: 16px)
│   ├── Label "Nội dung" (107×28, Montserrat 22px/28px 700, #00101A)
│   └── Input (flex:1, h:56, p:16px 24px, border: 1px #998C5F, radius: 8px, bg: #FFF)
│
├── URL Field Row (672×56, flex-row, items-center, gap: 16px)
│   ├── Label "URL" (47×28, Montserrat 22px/28px 700, #00101A)
│   └── Input (flex:1, h:56, p:16px 24px, border: 1px #998C5F, radius: 8px, bg: #FFF)
│
└── Button Group (672×60, flex-row, gap: 24px)
    ├── Cancel "Hủy" + X (auto×60, p:16px 40px, border: 1px #998C5F, radius: 4px, bg: rgba(255,234,158,0.1))
    │   Text: Montserrat 16px/24px 700, #00101A, letter-spacing: 0.15px
    └── Save "Lưu" + Link (502×60, p:16px, bg: #FFEA9E, radius: 8px, flex-center)
        Text: Montserrat 22px/28px 700, #00101A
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
| Dialog | width: 100%, max-width: calc(100vw - 32px), padding: 24px |
| Title | font-size: 24px, line-height: 32px |
| Field rows | flex-direction: column, gap: 8px |
| Labels | text-align: left, width: auto |
| Inputs | width: 100% |
| Button group | flex-direction: column, gap: 12px |
| Save button | width: 100% |
| Cancel button | width: 100% |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Dialog | width: 100%, max-width: 752px |
| Layout | Same as desktop |

#### Desktop (≥ 1024px)

| Component | Changes |
|-----------|---------|
| Dialog | width: 752px (as designed) |

---

## Icon Specifications

| Icon Name | Size | Color | Usage | Node ID |
|-----------|------|-------|-------|---------|
| Close (X) | 24×24 | #00101A | Cancel button suffix | I1002:12682;1002:12544;186:2761 |
| Link | 24×24 | #00101A | Save button suffix | I1002:12682;1002:12545;186:1766 |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Dialog | opacity, transform | 200ms | ease-out | Open/Close |
| Inputs | border-color | 150ms | ease-in-out | Focus/Blur |
| Cancel Button | background-color | 150ms | ease-in-out | Hover |
| Save Button | background-color, opacity | 150ms | ease-in-out | Hover, Disabled toggle |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Dialog Container | 1002:12682 | `bg-[#FFF8E1] rounded-3xl p-10 flex flex-col gap-8` | `<AddLinkDialog />` |
| Title | I1002:12682;1002:12500 | `text-[32px] font-bold leading-10 font-montserrat text-[#00101A]` | `<h2>` |
| Text Field Row | I1002:12682;1002:12501 | `flex items-center gap-4 w-full` | `<FormField />` |
| Text Label | I1002:12682;1002:12502 | `text-[22px] font-bold leading-7 font-montserrat text-[#00101A]` | `<label>` |
| Text Input | I1002:12682;1002:12503 | `flex-1 h-14 px-6 py-4 border border-[#998C5F] rounded-lg bg-white` | `<Input />` |
| URL Field Row | I1002:12682;1002:12652 | `flex items-center gap-4 w-full` | `<FormField />` |
| URL Label | I1002:12682;1002:12653 | `text-[22px] font-bold leading-7 font-montserrat text-[#00101A]` | `<label>` |
| URL Input | I1002:12682;1002:12654 | `flex-1 h-14 px-6 py-4 border border-[#998C5F] rounded-lg bg-white` | `<Input />` |
| Button Group | I1002:12682;1002:12543 | `flex gap-6 w-full` | `<div>` |
| Cancel Button | I1002:12682;1002:12544 | `px-10 py-4 border border-[#998C5F] rounded bg-[rgba(255,234,158,0.1)] flex items-center gap-2 font-bold text-base` | `<Button variant="cancel">` |
| Save Button | I1002:12682;1002:12545 | `flex-1 h-[60px] bg-[#FFEA9E] rounded-lg flex items-center justify-center gap-2 font-bold text-[22px]` | `<Button variant="primary">` |

---

## Notes

- All colors use the project's warm yellow theme palette
- Font: Montserrat (must be loaded via Google Fonts or local files)
- Icons MUST be implemented as Icon Components, not SVG files or img tags
- Dialog likely renders as a modal overlay — needs backdrop/overlay styling
- Prefer TailwindCSS utility classes per constitution
