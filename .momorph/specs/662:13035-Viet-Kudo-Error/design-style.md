# Design Style: Viết Kudo — Error State & Nickname

**Frame ID**: `662:13035`
**Frame Name**: `Viết KUDO - Lỗi chưa điền đủ thông tin đã ấn gửi`
**Extracted At**: 2026-03-23

---

## Design Tokens (Additions to Base Modal)

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-error-text | #CF1322 | 100% | Validation error message text |
| --color-counter | #CF1322 | 100% | Character counter text (right-aligned) |
| --color-counter-default | #999999 | 100% | Character counter when within limit |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-error-message | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-counter | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-nickname-label | Montserrat | 22px | 700 | 28px | 0 |
| --text-nickname-input | Montserrat | 16px | 700 | 24px | 0 |

---

## Component Style Details

### Validation Error Message

| Property | Value | CSS |
|----------|-------|-----|
| position | Below anonymous/nickname section, above action bar | — |
| width | 100% (fill parent) | `width: 100%` |
| text-align | left | `text-align: left` |
| font-family | Montserrat | `font-family: var(--font-montserrat)` |
| font-size | 16px | `text-base` |
| font-weight | 700 | `font-bold` |
| line-height | 24px | `leading-6` |
| letter-spacing | 0.15px | `tracking-[0.15px]` |
| color | #CF1322 | `text-[#CF1322]` |
| margin-bottom | 8px (gap before action bar) | — |

**Content**: "Bạn cần điền đủ Người nhận, Lời nhắn gửi và Hashtag để gửi Kudos!"

---

### Character Counter

| Property | Value | CSS |
|----------|-------|-----|
| position | Below editor helper text, right-aligned | `text-right` |
| font-family | Montserrat | `font-family: var(--font-montserrat)` |
| font-size | 16px | `text-base` |
| font-weight | 700 | `font-bold` |
| color (default) | #999 | `text-[#999]` |
| color (at limit) | #CF1322 | `text-[#CF1322]` |
| format | "X/1.000" (dot as thousand separator) | — |

**Layout**: Sits on the same line as the helper text "Bạn có thể..." — flex row, space-between:
```
[Bạn có thể "@ + tên"...]                    [0/1.000]
```

---

### Nickname Ẩn Danh Field

| Property | Value | CSS |
|----------|-------|-----|
| **Layout** | flex row, items-center, gap-4 | `flex items-center gap-4` |
| **Visibility** | Only visible when anonymous checkbox is checked | Conditional render |
| **Label** | "Nickname ẩn danh" | — |
| label-font-size | 22px | `text-[22px]` |
| label-font-weight | 700 | `font-bold` |
| label-color | #00101A | `text-[#00101A]` |
| **Asterisk** | "*" | — |
| asterisk-color | #CF1322 | `text-[#CF1322]` |
| **Input** | Fill remaining width | `flex-1` |
| input-height | 56px (h-14) | `h-14` |
| input-border | 1px solid #998C5F | `border border-[#998C5F]` |
| input-border-radius | 8px | `rounded-lg` |
| input-background | white | `bg-white` |
| input-padding | 16px 24px | `p-4 px-6` |
| input-font-size | 16px | `text-base` |
| input-font-weight | 700 | `font-bold` |
| input-color | #00101A | `text-[#00101A]` |
| input-placeholder | (none — user types nickname) | — |

**Error state**: `border-[#CF1322]` when validation fails

---

## Layout Structure (Changes from Base Modal)

```
┌─────────────────────────────────────────────────────────┐
│  WriteKudoModal (bg: #FFF8E1, rounded-3xl, p-10)        │
│                                                          │
│  Title: "Gửi lời cám ơn..."                             │
│                                                          │
│  ┌─ RecipientField ──────────────────────────────────┐   │
│  │  [Người nhận *]  [Input: Dương Huỳnh Xuân Nhật B]│   │
│  └───────────────────────────────────────────────────┘   │
│                                                          │
│  ┌─ KudoEditor ──────────────────────────────────────┐   │
│  │  [Toolbar: B I S ≡ 🔗 ❝]                         │   │
│  │  [Textarea: "Tôi rất chi là quý bạn"]            │   │
│  └───────────────────────────────────────────────────┘   │
│  [Bạn có thể "@+tên"...]              [0/1.000] ← NEW   │
│                                                          │
│  ┌─ HashtagField ────────────────────────────────────┐   │
│  │  [Hashtag *] [chips...] [+ Hashtag Tối đa 5]     │   │
│  └───────────────────────────────────────────────────┘   │
│                                                          │
│  ┌─ ImageAttachment ─────────────────────────────────┐   │
│  │  [Image] [thumbs...] [+ Image Tối đa 5]          │   │
│  └───────────────────────────────────────────────────┘   │
│                                                          │
│  ☐ Gửi lời cám ơn và ghi nhận ẩn danh                   │
│                                                          │
│  ┌─ NicknameField (NEW — conditional) ───────────────┐   │
│  │  [Nickname ẩn danh *]  [Input: Doraemon]          │   │
│  └───────────────────────────────────────────────────┘   │
│                                                          │
│  ⚠ "Bạn cần điền đủ..." ← NEW error message             │
│                                                          │
│  ┌─ Action Bar ──────────────────────────────────────┐   │
│  │  [Hủy ✕]              [        Gửi ▷          ]  │   │
│  └───────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Error message | — | `text-base font-bold text-[#CF1322]` | In `WriteKudoModal` |
| Character counter | — | `text-base font-bold text-[#999]` (or `text-[#CF1322]` at limit) | In `KudoEditor` |
| Nickname field | — | `flex items-center gap-4` + input styles matching DanhHieuField | `NicknameField` component |

---

## Notes

- The "Danh hiệu" field is NOT present in this error state frame — it appears the design removed it
- The "Gửi" button is always enabled — validation fires on click, not live
- The character counter uses Vietnamese number format: dot as thousand separator ("1.000" not "1,000")
- The nickname field only appears when anonymous checkbox is checked
- Error message has `aria-live="assertive"` for screen reader announcements
