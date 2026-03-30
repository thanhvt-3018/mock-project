# Design Style: View Kudo Detail

**Frame ID**: `520:18779`
**Frame Name**: `View Kudo`
**Extracted At**: 2026-03-23

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-overlay | #00101A | 80% | Modal backdrop |
| --color-card-bg | #FFFFFF | 100% | Content card background |
| --color-modal-bg | #00101A | ~95% | Modal container (dark theme) |
| --color-text-primary | #FFFFFF | 100% | Name, timestamp text on dark bg |
| --color-text-content | #00101A | 100% | Content text on white card |
| --color-text-title | #00101A | 100% | Title text (uppercase) |
| --color-hashtag | #FFEA9E | 100% | Hashtag text (gold) |
| --color-badge-bg | #CF1322 | 100% | Category badge background (red) |
| --color-badge-text | #FFFFFF | 100% | Category badge text |
| --color-heart-active | #CF1322 | 100% | Heart icon when liked |
| --color-border-card | #2E3940 | 100% | Content card border |
| --color-timestamp | #999999 | 100% | Timestamp text |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-name | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-department | Montserrat | 14px | 500 | 20px | 0 |
| --text-timestamp | Montserrat | 16px | 500 | 24px | 0 |
| --text-title | Montserrat | 16px | 700 | 24px | 0.5px |
| --text-content | Montserrat | 20px | 400 | 32px | 0 |
| --text-hashtag | Montserrat | 16px | 700 | 24px | 0 |
| --text-heart-count | Montserrat | 16px | 700 | 24px | 0 |
| --text-action | Montserrat | 16px | 700 | 24px | 0 |
| --text-badge | Montserrat | 12px | 700 | 16px | 0 |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-modal-padding | 40px | Modal internal padding (p-10) |
| --spacing-section-gap | 24px | Gap between major sections |
| --spacing-sender-gap | 16px | Gap between sender avatars/info |
| --spacing-image-gap | 8px | Gap between thumbnail images |
| --spacing-action-bar | 24px | Padding in action bar |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-modal | 24px | Modal container (rounded-3xl) |
| --radius-card | 12px | Content card (rounded-xl) |
| --radius-badge | 9999px | Category badge (pill) |
| --radius-avatar | 9999px | Avatar (rounded-full) |
| --radius-thumbnail | 12px | Image thumbnails |

---

## Layout Structure (ASCII)

```
┌─────────────────────────────────────────────────────────────────┐
│  Overlay (fixed inset-0 z-50, bg rgba(0,16,26,0.8))            │
│                                                                  │
│  ┌─────────────────────── Modal ────────────────────────────┐   │
│  │  (w-[752px] max-h-[90vh] overflow-y-auto, p-10,         │   │
│  │   rounded-3xl, bg-[#0B1218]/95, centered)                │   │
│  │                                                           │   │
│  │  ┌─ Sender/Receiver Row (flex justify-center gap-4) ──┐  │   │
│  │  │  [Avatar 60×60] [Name] [Dept] [Badge]              │  │   │
│  │  │              [SendArrow ▷]                          │  │   │
│  │  │  [Avatar 60×60] [Name] [Dept] [Badge]              │  │   │
│  │  └────────────────────────────────────────────────────┘  │   │
│  │                                                           │   │
│  │  10:00 - 10/30/2025  (timestamp, text-[#999])            │   │
│  │                                                           │   │
│  │  NGƯỜI HÙNG CỦA LÒNG EM  (title, uppercase, bold)       │   │
│  │                                                           │   │
│  │  ┌─ Content Card (bg-white, rounded-xl, p-8) ─────────┐ │   │
│  │  │  Long-form rich text content, 20px, leading-8       │ │   │
│  │  │  Scrollable if overflow                              │ │   │
│  │  │  Max height ~500px with overflow-y-auto             │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                           │   │
│  │  [img1][img2][img3][img4][img5]  (80×80 thumbnails)      │   │
│  │                                                           │   │
│  │  #Dedicated #Inspiring #Dedicated...  (gold hashtags)    │   │
│  │                                                           │   │
│  │  ┌─ Action Bar (flex justify-between) ─────────────────┐ │   │
│  │  │  [10 ❤️]                     [Copy Link 🔗] [Đóng]  │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Modal Container

| Property | Value | CSS |
|----------|-------|-----|
| width | 752px | `w-[752px]` |
| max-height | 90vh | `max-h-[90vh]` |
| overflow | auto | `overflow-y-auto` |
| padding | 40px | `p-10` |
| border-radius | 24px | `rounded-3xl` |
| background | rgba(11, 18, 24, 0.95) | Dark semi-transparent |
| display | flex column | `flex flex-col` |
| gap | 24px | `gap-6` |

### Sender/Receiver Section

| Property | Value | CSS |
|----------|-------|-----|
| layout | flex, center, gap-4 | `flex items-start justify-center gap-4` |
| avatar-size | 60×60 | `w-[60px] h-[60px] rounded-full` |
| name | 16px/700 white | `text-base font-bold text-white` |
| department | 14px/500 white/70 | `text-sm font-medium text-white/70` |
| badge | 12px/700 white on #CF1322, pill | `text-xs font-bold text-white bg-[#CF1322] rounded-full px-2 py-0.5` |
| send-arrow | SendIcon or ▷, centered between | — |

### Timestamp

| Property | Value | CSS |
|----------|-------|-----|
| font | 16px/500 | `text-base font-medium` |
| color | #999 | `text-[#999]` |

### Title

| Property | Value | CSS |
|----------|-------|-----|
| font | 16px/700, uppercase | `text-base font-bold uppercase` |
| color | white | `text-white` |
| text-align | center | `text-center` |
| letter-spacing | 0.5px | `tracking-[0.5px]` |

### Content Card

| Property | Value | CSS |
|----------|-------|-----|
| background | white | `bg-white` |
| border-radius | 12px | `rounded-xl` |
| padding | 32px | `p-8` |
| max-height | ~500px | `max-h-[500px] overflow-y-auto` |
| font | 20px/400, line-height 32px | `text-xl leading-8` |
| color | #00101A | `text-[#00101A]` |
| text-align | justify | `text-justify` |

### Image Thumbnails

| Property | Value | CSS |
|----------|-------|-----|
| size | 80×80 | `w-20 h-20` |
| border-radius | 12px | `rounded-xl` |
| object-fit | cover | `object-cover` |
| gap | 8px | `gap-2` |
| layout | flex row | `flex gap-2` |

### Hashtags

| Property | Value | CSS |
|----------|-------|-----|
| font | 16px/700 | `text-base font-bold` |
| color | #FFEA9E (gold) | `text-[#FFEA9E]` |
| layout | inline, space-separated | `flex flex-wrap gap-1` |

### Action Bar

| Property | Value | CSS |
|----------|-------|-----|
| layout | flex, justify-between, items-center | `flex justify-between items-center` |
| padding-top | 16px | `pt-4` |
| border-top | 1px solid #2E3940 | `border-t border-[#2E3940]` |

**Heart (left side):**
- Heart count: 16px/700 white
- HeartIcon: 20×20, red when active, white/70 when inactive

**Actions (right side):**
- "Copy Link" + LinkIcon: 16px/700 white, flex gap-1, cursor-pointer
- "Đóng": 16px/700 white, cursor-pointer

---

## Responsive Specifications

### Mobile (< 768px)

| Component | Changes |
|-----------|---------|
| Modal | w-[calc(100vw-32px)], p-6, gap-4 |
| Content card | p-4, text-base, max-h-[300px] |
| Sender/receiver | Stack vertically, smaller avatars (48×48) |
| Image thumbnails | 64×64 |
| Action bar | flex-wrap if needed |

### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Modal | w-[680px], p-8 |

---

## Implementation Mapping

| Design Element | Tailwind / CSS | React Component |
|----------------|---------------|-----------------|
| Modal overlay | `fixed inset-0 z-50 bg-[rgba(0,16,26,0.8)]` | `ViewKudoModal` |
| Modal container | `w-[752px] max-h-[90vh] p-10 rounded-3xl` | `ViewKudoModal` |
| Sender→Receiver | `flex items-start justify-center gap-4` | `ViewKudoSenderReceiver` (or inline) |
| Content card | `bg-white rounded-xl p-8 max-h-[500px] overflow-y-auto` | Inline in modal |
| Image gallery | `flex gap-2` with 80×80 thumbnails | Inline or reuse pattern |
| Hashtag row | `flex flex-wrap gap-1 text-[#FFEA9E] font-bold` | Inline |
| Heart button | Reuse `HeartButton` from kudos feed | `HeartButton` |
| Copy link | Reuse `CopyLinkButton` from kudos feed | `CopyLinkButton` |
| Close button | `text-base font-bold text-white cursor-pointer` | Inline button |

---

## Notes

- The modal has a **dark background** (unlike the Write Kudo modal which is cream #FFF8E1)
- Content card is **white** inside the dark modal — creates contrast for readability
- Content text is larger (20px) than feed cards (16px) for comfortable reading
- The sender/receiver layout reuses the same pattern as `KudoPostSender` but centered and without the star rating display in this view (badge shown instead)
- Category badge uses red (#CF1322) background with white text, pill shape
- Heart count and actions are on the same row, separated by space-between
- "Đóng" is plain text, not a button with border — simple close action
