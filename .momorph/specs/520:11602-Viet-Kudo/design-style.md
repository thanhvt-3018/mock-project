# Design Style: Viết Kudo

**Frame ID**: `520:11602`
**Frame Name**: `Viết Kudo`
**Extracted At**: 2026-03-17

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-modal-bg | #FFF8E1 | 100% | Modal background (rgba(255, 248, 225, 1)) |
| --color-page-bg | #00101A | 100% | Page background behind modal |
| --color-overlay | #00101A | 80% | Modal overlay/mask (rgba(0, 16, 26, 0.8)) |
| --color-text-primary | #00101A | 100% | Title, labels, body text |
| --color-text-secondary | #999 | 100% | Placeholder text, helper text |
| --color-required | #CF1322 | 100% | Required field asterisk (*) (rgba(207, 19, 34, 1)) |
| --color-border | #998C5F | 100% | Input borders, image borders |
| --color-input-bg | #FFF | 100% | Input/textarea background |
| --color-btn-primary | #FFEA9E | 100% | "Gửi" button background |
| --color-btn-secondary-bg | rgba(255, 234, 158, 0.1) | 10% | "Hủy" button background |
| --color-btn-secondary-border | #998C5F | 100% | "Hủy" button border |
| --color-error | #E46060 | 100% | Validation error text (rgba(228, 96, 96, 1)) |
| --color-error-delete | #D4271D | 100% | Image delete button (rgba(212, 39, 29, 1)) |
| --color-gold-accent | #FAE287 | 100% | Gold accent / link color |
| --color-toolbar-link | #998C5F | 100% | "Tiêu chuẩn cộng đồng" link color |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-modal-title | Montserrat | 32px | 700 | 40px | 0 |
| --text-field-label | Montserrat | 22px | 700 | 28px | 0 |
| --text-input | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-helper | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-placeholder | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-btn-primary | Montserrat | 16px | 700 | 28px | 0 |
| --text-btn-secondary | Montserrat | 16px | 700 | 24px | 0 |
| --text-tag-limit | Montserrat | 11px | 700 | - | 0 |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-modal-padding | 40px | Modal internal padding |
| --spacing-section-gap | 32px | Gap between modal sections |
| --spacing-field-gap | 16px | Gap between label and input |
| --spacing-content-gap | 24px | Gap inside Content section (editor + hashtag + images) |
| --spacing-toolbar-gap | 4px | Gap between toolbar buttons |
| --spacing-tag-gap | 8px | Gap between hashtag chips |
| --spacing-action-gap | 24px | Gap between Hủy and Gửi buttons |
| --spacing-helper-gap | 4px | Gap between input and helper text |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-modal | 24px | Modal container |
| --radius-input | 8px | Input fields, dropdown, textarea |
| --radius-btn-primary | 8px | "Gửi" button |
| --radius-btn-secondary | 4px | "Hủy" button |
| --radius-tag | 100px | Hashtag chips (pill shape) |
| --radius-image | 18px | Image thumbnails |
| --border-input | 1px solid #998C5F | Input/textarea border |
| --border-image | 1px solid #998C5F | Image thumbnail border |

---

## Layout Specifications

### Modal Container (Node: `520:11647`)

| Property | Value |
|----------|-------|
| width | 752px |
| height | auto (content-driven, design: 1012px) |
| padding | 40px |
| background | #FFF8E1 (rgba(255, 248, 225, 1)) |
| border-radius | 24px |
| display | flex |
| flex-direction | column |
| gap | 32px |
| position | centered on viewport |

### Layout Structure (ASCII)

```
┌─────────────────── Modal (752px, p-40, gap-32, rounded-3xl, bg-#FFF8E1) ──────────────────┐
│                                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│  │  A: Title — "Gửi lời cám ơn và ghi nhận đến đồng đội"                                  │  │
│  │  (672px, 32px/700, text-center, color #00101A)                                          │  │
│  └─────────────────────────────────────────────────────────────────────────────────────────┘  │
│                                                                                              │
│  ┌───────────────────┬─────────────────────────────────────────────────────────────────────┐  │
│  │  B: Label          │  B.2: Search Input (514×56, border #998C5F, rounded-lg)             │  │
│  │  "Người nhận *"    │  placeholder: "Tìm kiếm" + dropdown chevron                       │  │
│  │  (22px/700)        │                                                                    │  │
│  └───────────────────┴─────────────────────────────────────────────────────────────────────┘  │
│                                                                                              │
│  ┌───────────────────┬─────────────────────────────────────────────────────────────────────┐  │
│  │  Danh hiệu *       │  Input (514px, border #998C5F, rounded-lg)                         │  │
│  │  (22px/700)        │  placeholder: "Dành tặng một danh hiệu cho đồng đội"              │  │
│  │                    │  Helper: "Ví dụ: Người truyền động lực cho tôi..."                 │  │
│  └───────────────────┴─────────────────────────────────────────────────────────────────────┘  │
│                                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│  │  Content Section (672px, gap-24, flex-col)                                              │  │
│  │  ┌─────────────────────────────────────────────────────────────────────────────────┐    │  │
│  │  │  Nhập Kudo (672×268, gap-4)                                                     │    │  │
│  │  │  ┌─────────────────────────────────────────────────────────────────────────┐     │    │  │
│  │  │  │  Toolbar: [B] [I] [S] [List] [Link] [Quote]  |  "Tiêu chuẩn cộng đồng"│     │    │  │
│  │  │  ├─────────────────────────────────────────────────────────────────────────┤     │    │  │
│  │  │  │  Textarea (672×~200px, bg white, border #998C5F bottom-rounded)         │     │    │  │
│  │  │  │  placeholder: "Hãy gửi gắm lời cám ơn..."                              │     │    │  │
│  │  │  └─────────────────────────────────────────────────────────────────────────┘     │    │  │
│  │  │  Helper: 'Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác'                  │    │  │
│  │  └─────────────────────────────────────────────────────────────────────────────────┘    │  │
│  │                                                                                         │  │
│  │  ┌─────────────────────────────────────────────────────────────────────────────────┐    │  │
│  │  │  E: Hashtag Row (672×48, flex-row, gap-16)                                       │    │  │
│  │  │  "Hashtag *" (22px/700) | [+ Hashtag / Tối đa 5] | [chip] [chip] ...            │    │  │
│  │  └─────────────────────────────────────────────────────────────────────────────────┘    │  │
│  │                                                                                         │  │
│  │  ┌─────────────────────────────────────────────────────────────────────────────────┐    │  │
│  │  │  F: Image Row (672×80, flex-row, gap-16)                                         │    │  │
│  │  │  "Image" | [80×80 thumb] [80×80] [80×80] [80×80] [80×80] | [+ Image / Tối đa 5]│    │  │
│  │  └─────────────────────────────────────────────────────────────────────────────────┘    │  │
│  └─────────────────────────────────────────────────────────────────────────────────────────┘  │
│                                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│  │  G: Anonymous Checkbox (672×28, flex-row, gap-16)                                       │  │
│  │  [☐] "Gửi lời cám ơn và ghi nhận ẩn danh"                                              │  │
│  └─────────────────────────────────────────────────────────────────────────────────────────┘  │
│                                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│  │  H: Action Buttons (672×60, flex-row, gap-24)                                           │  │
│  │  [Hủy ✕] (146px, border, rounded-sm)  |  [Gửi ▷] (502px, bg #FFEA9E, rounded-lg)      │  │
│  └─────────────────────────────────────────────────────────────────────────────────────────┘  │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### A: Modal Title (`I520:11647;520:9870`)

| Property | Value | CSS |
|----------|-------|-----|
| width | 672px | `width: 100%` |
| height | 80px (2 lines) | `min-height: 80px` |
| font-family | Montserrat | `font-family: var(--font-montserrat)` |
| font-size | 32px | `text-3xl` (custom 32px) |
| font-weight | 700 | `font-bold` |
| line-height | 40px | `leading-10` |
| text-align | center | `text-center` |
| color | #00101A | `text-[#00101A]` |

---

### B: Người Nhận Field (`I520:11647;520:9871`)

| Property | Value | CSS |
|----------|-------|-----|
| layout | flex row, gap 16px | `flex items-center gap-4` |
| width | 672px | `w-full` |
| height | 56px | `h-14` |

**Label** (22px/700, #00101A): "Người nhận" + red asterisk "*" (16px/700, #CF1322)

**Search Input** (`I520:11647;520:9873`):
| Property | Value |
|----------|-------|
| width | 514px |
| height | 56px |
| padding | 16px 24px |
| background | #FFF |
| border | 1px solid #998C5F |
| border-radius | 8px |
| placeholder | "Tìm kiếm" (16px/700, #999) |
| dropdown icon | 24×24 chevron on right |

---

### Danh Hiệu Field (`I520:11647;1688:10448`)

| Property | Value |
|----------|-------|
| width | 672px |
| height | 104px (label + input + helper) |

**Label**: "Danh hiệu" (22px/700, #00101A) + "*" (16px/700, #CF1322)

**Input**: Same style as Người nhận input (514×56, border #998C5F, rounded-lg, bg white, padding 16px 24px)
- Placeholder: "Dành tặng một danh hiệu cho đồng đội" (16px/700, #999)

**Helper Text**: "Ví dụ: Người truyền động lực cho tôi. / Danh hiệu sẽ hiển thị làm tiêu đề Kudos của bạn." (16px/700, #999, 2 lines)

---

### C/D: Rich Text Editor (`I520:11647;520:9877` + `I520:11647;520:9886`)

**Toolbar** (flex-row, inside the editor top area):
| Button | Node | Type | Size |
|--------|------|------|------|
| Bold (B) | `520:9881` | toggle | ~48×48 |
| Italic (I) | `662:11119` | toggle | ~48×48 |
| Strikethrough (S) | `662:11213` | toggle | ~48×48 |
| Numbered List | `662:10376` | toggle | ~48×48 |
| Link | `662:10507` | action | ~48×48 |
| Quote | `662:10647` | toggle | ~48×48 |

- Toolbar has top-left rounded corners (`8px 0 0 0`), textarea has bottom rounded corners (`0 0 8px 8px`)
- "Tiêu chuẩn cộng đồng" link to the right of toolbar (gold/accent color)
- Separator between toolbar and textarea

**Textarea**:
| Property | Value |
|----------|-------|
| width | 672px |
| height | ~200px (expandable) |
| background | #FFF |
| border | 1px solid #998C5F (bottom + sides) |
| border-radius | 0 0 8px 8px |
| padding | 16px |
| placeholder | "Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!" |
| placeholder-color | #999 |

**Helper** (`I520:11647;520:9887`): 'Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác' (16px, #999)

---

### E: Hashtag Field (`I520:11647;520:9890`)

| Property | Value |
|----------|-------|
| layout | flex row, gap 16px |
| width | 672px |
| height | 48px |

**Label**: "Hashtag" (22px/700, #00101A) + "*" (16px/700, #CF1322)

**Add Button** (`662:8595`): "+ Hashtag" text + "Tối đa 5" subtitle, border pill style
- Layout: flex-row, gap 8px between chips
- Chip: pill shape (border-radius 100px), removable with "x"

---

### F: Image Attachment (`I520:11647;520:9896`)

| Property | Value |
|----------|-------|
| layout | flex row, gap 16px, items-center |
| width | 672px |
| height | 80px |

**Label**: "Image" (22px/700, #00101A)

**Thumbnail** (per image):
| Property | Value |
|----------|-------|
| width | 80px |
| height | 80px |
| border | 1px solid #998C5F |
| border-radius | 18px |
| object-fit | cover |
| delete button | red circle "x" at top-right (rgba(212, 39, 29, 1)) |

**Add Button** (`662:9132`): "+ Image" + "Tối đa 5" (same style as hashtag add button)

---

### G: Anonymous Checkbox (`I520:11647;520:14099`)

| Property | Value |
|----------|-------|
| layout | flex row, gap 16px, items-center |
| width | 672px |
| height | 28px |
| checkbox | standard checkbox, unchecked by default |
| label | "Gửi lời cám ơn và ghi nhận ẩn danh" (16px, #999) |

---

### H: Action Buttons (`I520:11647;520:9905`)

| Property | Value |
|----------|-------|
| layout | flex row, gap 24px |
| width | 672px |
| height | 60px |

**Hủy Button** (`520:9906`):
| Property | Value |
|----------|-------|
| background | rgba(255, 234, 158, 0.1) |
| border | 1px solid #998C5F |
| border-radius | 4px |
| padding | 16px 40px |
| text | "Hủy" (16px/700, #00101A) + close icon (24×24) |
| align | center, gap 4px |

**Gửi Button** (`520:9907`):
| Property | Value |
|----------|-------|
| width | 502px |
| height | 60px |
| background | #FFEA9E |
| border-radius | 8px |
| padding | 16px |
| text | "Gửi" (16px/700, #00101A) + send icon (24×24) |
| align | center, gap 4px |
| disabled | opacity reduced when required fields empty |

**States:**
| State | Gửi Button |
|-------|------------|
| Default | bg: #FFEA9E |
| Hover | brightness-105, slight shadow |
| Disabled | opacity: 0.5, cursor: not-allowed |
| Loading | show spinner, text "Đang gửi..." |

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 767px |
| Tablet | 768px | 1023px |
| Desktop | 1024px | infinity |

### Responsive Changes

#### Mobile (< 768px)
| Component | Changes |
|-----------|---------|
| Modal | width: 100vw - 32px, padding: 24px |
| Title | font-size: 24px |
| Field labels | font-size: 18px, stacked above inputs |
| Input fields | width: 100% |
| Image thumbnails | 64×64 |
| Action buttons | stacked vertically, both full-width |

#### Tablet (768px - 1023px)
| Component | Changes |
|-----------|---------|
| Modal | width: 680px, padding: 32px |
| Layout | Same as desktop but slightly narrower |

#### Desktop (>= 1024px)
| Component | Changes |
|-----------|---------|
| Modal | width: 752px, padding: 40px |
| Layout | As per design spec |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| Dropdown chevron | 24×24 | #00101A | Recipient search input |
| Bold (B) | ~24×24 | #00101A | Toolbar toggle |
| Italic (I) | ~24×24 | #00101A | Toolbar toggle |
| Strikethrough (S) | ~24×24 | #00101A | Toolbar toggle |
| Numbered List | ~24×24 | #00101A | Toolbar toggle |
| Link | ~24×24 | #00101A | Toolbar action |
| Quote | ~24×24 | #00101A | Toolbar toggle |
| Close (✕) | 24×24 | #00101A | Hủy button icon |
| Send (▷) | 24×24 | #00101A | Gửi button icon |
| Delete (✕) | 16×16 | #D4271D | Image thumbnail delete |
| Add (+) | 16×16 | #00101A | Hashtag/Image add buttons |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Modal | opacity, transform | 200ms | ease-out | Open/Close |
| Overlay | opacity | 200ms | ease-out | Open/Close |
| Button | background-color, transform | 150ms | ease-in-out | Hover |
| Input | border-color | 150ms | ease-in-out | Focus |
| Toolbar button | background-color | 100ms | ease | Toggle |
| Image thumbnail | opacity | 150ms | ease | Add/Remove |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind Classes | React Component |
|----------------|---------------|-----------------|-----------------|
| Modal Container | `520:11647` | `w-[752px] p-10 flex flex-col gap-8 rounded-3xl bg-[#FFF8E1]` | `<WriteKudoModal>` |
| Title | `I520:11647;520:9870` | `text-[32px] font-bold leading-10 text-center text-[#00101A]` | Text in modal |
| Recipient Field | `I520:11647;520:9871` | `flex items-center gap-4` | `<RecipientField>` |
| Danh hiệu Field | `I520:11647;1688:10448` | `flex flex-col gap-1` | `<DanhHieuField>` |
| Rich Text Editor | `I520:11647;520:9877` + `520:9886` | `flex flex-col` | `<RichTextEditor>` |
| Toolbar | child of editor | `flex items-center border border-[#998C5F] rounded-t-lg` | `<EditorToolbar>` |
| Textarea | child of editor | `border border-[#998C5F] rounded-b-lg p-4 min-h-[200px]` | `<EditorContent>` |
| Hashtag Field | `I520:11647;520:9890` | `flex items-start gap-4` | `<HashtagField>` |
| Image Attachment | `I520:11647;520:9896` | `flex items-center gap-4` | `<ImageAttachment>` |
| Image Thumbnail | child of F | `w-20 h-20 rounded-[18px] border border-[#998C5F] relative` | `<ImageThumbnail>` |
| Anonymous Toggle | `I520:11647;520:14099` | `flex items-center gap-4` | `<AnonymousToggle>` |
| Hủy Button | `520:9906` | `px-10 py-4 border border-[#998C5F] rounded bg-[rgba(255,234,158,0.1)]` | `<Button variant="secondary">` |
| Gửi Button | `520:9907` | `flex-1 h-[60px] bg-[#FFEA9E] rounded-lg font-bold` | `<Button variant="primary">` |

---

## Notes

- Modal background is warm cream (#FFF8E1), NOT the standard dark theme
- All text inside modal uses #00101A (dark navy), not white
- The toolbar and textarea share a combined border — toolbar has `rounded-t-lg`, textarea has `rounded-b-lg`
- Toolbar buttons are toggle states (active = pressed appearance)
- The "Tiêu chuẩn cộng đồng" link appears inline in the toolbar area, right-aligned
- Image delete buttons are positioned absolute top-right on each thumbnail
- All icons MUST be React components per constitution, not img/svg file references
