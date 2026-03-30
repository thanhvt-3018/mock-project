# Design Style: Sun* Kudos - Live Board

**Frame ID**: `2940:13431`
**Frame Name**: `Sun* Kudos - Live board`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Extracted At**: 2026-03-10

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-page-bg | #00101A | 100% | Page background (deep navy) |
| --color-gold-primary | #FFEA9E | 100% | Primary accent: headings, active states, highlights, hearts |
| --color-gold-glow | #FAE287 | 100% | Gold glow in shadows and text-shadow |
| --color-gold-warm | #FFF8E1 | 100% | Warm gold for Kudos logo text |
| --color-gold-light | #FFF3C6 | 100% | Light gold for secondary accents |
| --color-white | #FFFFFF | 100% | Body text, card text, labels |
| --color-dark-slate | #2E3940 | 100% | Dividers, card borders, subtle backgrounds |
| --color-dark-deep | #00070C | 100% | Deeper dark for overlays |
| --color-header-bg | rgba(16, 20, 23, 0.8) | 80% | Header glassmorphism background |
| --color-red-accent | #D4271D | 100% | Notification badge, heart icon filled |
| --color-red-soft | rgba(241, 118, 118, 1) | 100% | Heart count labels |
| --color-beige | #DBD1C1 | 100% | Muted text, secondary labels |
| --color-muted-gold | #998C5F | 100% | Subtle borders (profile button) |
| --color-gold-10 | rgba(255, 234, 158, 0.1) | 10% | Hover backgrounds, subtle fills |
| --color-gold-40 | rgba(255, 234, 158, 0.4) | 40% | Spotlight highlights |
| --color-muted-gray | rgba(153, 153, 153, 1) | 100% | Muted/disabled text |
| --color-overlay | rgba(0, 0, 0, 0.7) | 70% | Dark overlays |
| --color-spotlight-bg | rgba(9, 36, 50, 0.5) | 50% | Spotlight board background |
| --color-gradient-kv | linear-gradient(25deg, #00101A 14.74%, rgba(0, 19, 32, 0.00) 47.8%) | — | Keyvisual gradient overlay |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-display | SVN-Gotham | 57px | 700 | 64px | -0.25px |
| --text-heading-1 | Montserrat | 36px | 700 | 44px | 0.1px |
| --text-heading-2 | Montserrat | 24px | 700 | 32px | 0px |
| --text-heading-3 | Montserrat | 22px | 700 | 28px | 0px |
| --text-heading-4 | Montserrat | 20px | 700 | 28px | 0px |
| --text-body | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-body-regular | Montserrat | 16px | 400 | 24px | 0.15px |
| --text-caption | Montserrat | 14px | 700 | 20px | 0.1px |
| --text-caption-regular | Montserrat | 14px | 400 | 20px | 0.1px |
| --text-stat-value | Montserrat | 32px | 700 | 40px | 0px |
| --text-spotlight-count | SVN-Gotham | 140px | 700 | — | 0px |
| --text-copyright | Montserrat Alternates | 14px | 700 | 20px | 0px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-page-x | 144px | Horizontal page padding (1440→1152px content) |
| --spacing-section-y | 96px | Vertical section padding |
| --spacing-section-gap | 120px | Gap between major sections |
| --spacing-card-gap | 40px | Gap between Kudos cards in feed |
| --spacing-content-gap | 40px | Gap within content areas |
| --spacing-lg | 32px | Large spacing (card padding) |
| --spacing-md | 24px | Medium spacing |
| --spacing-sm | 16px | Small spacing |
| --spacing-xs | 8px | Tight spacing |
| --spacing-xxs | 4px | Minimal spacing |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-card | 24px | Kudos cards, spotlight container |
| --radius-button | 8px | Buttons, inputs |
| --radius-sm | 4px | Hashtag tags, small elements |
| --radius-pill | 100px | Pill inputs, avatars, badges |
| --border-gold | 1px solid #FFEA9E | Gold accent borders |
| --border-divider | 1px solid #2E3940 | Section dividers, card separators |
| --border-muted-gold | 1px solid #998C5F | Subtle borders |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-gold-glow | 0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287 | Gold glow on highlights |
| --shadow-text-gold | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Gold glow on headings |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| page-width | 1440px | Full design width |
| content-max-width | 1152px | 1440 - 2×144px padding |
| padding-x | 144px (desktop) | Reduces on smaller screens |

### Layout Structure (ASCII)

```
┌──────────────────────────────────────────────────────────────────────────┐
│  Page (1440px, bg: #00101A)                                              │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐    │
│  │  Header (1440×80px, fixed, glassmorphism, z-50)                  │    │
│  │  [Logo] [About SAA 2025] [Awards Info] [Sun* Kudos*] [🔔][VN▾][👤]│    │
│  └──────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐    │
│  │  KV Banner (1440×512px, bg-image, gradient overlay)              │    │
│  │  "Hệ thống ghi nhận và cảm ơn"                                  │    │
│  │  [KUDOS Logo]                                                    │    │
│  │  [✏ Hôm nay, bạn muốn gửi...?]  [🔍 Tìm kiếm profile Sunner] │    │
│  └──────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐    │
│  │  Content Area (1152px, px: 144px)                                 │    │
│  │                                                                  │    │
│  │  ┌──────────────────────────────────────────────────────────┐    │    │
│  │  │  HIGHLIGHT KUDOS Section                                  │    │    │
│  │  │  "Sun* Annual Awards 2025" subtitle                       │    │    │
│  │  │  "HIGHLIGHT KUDOS" heading                                │    │    │
│  │  │  [Hashtag ▾] [Phòng ban ▾]                               │    │    │
│  │  │  ┌─────┐ ┌─────────────┐ ┌─────┐                        │    │    │
│  │  │  │ ◀   │ │  Carousel   │ │  ▶  │                        │    │    │
│  │  │  │     │ │  (5 cards)  │ │     │                        │    │    │
│  │  │  └─────┘ └─────────────┘ └─────┘                        │    │    │
│  │  │  [◀] 2/5 [▶]                                             │    │    │
│  │  └──────────────────────────────────────────────────────────┘    │    │
│  │                                                                  │    │
│  │  ┌──────────────────────────────────────────────────────────┐    │    │
│  │  │  SPOTLIGHT BOARD Section                                  │    │    │
│  │  │  "Sun* Annual Awards 2025" subtitle                       │    │    │
│  │  │  "SPOTLIGHT BOARD" heading                                │    │    │
│  │  │  ┌────────────────────────────────────────────────────┐  │    │    │
│  │  │  │  Interactive Board (1152×620px, dark bg)            │  │    │    │
│  │  │  │  "388 KUDOS" large count                            │  │    │    │
│  │  │  │  [word cloud / name visualization]                  │  │    │    │
│  │  │  │  [🔍 search] [pan/zoom controls]                    │  │    │    │
│  │  │  └────────────────────────────────────────────────────┘  │    │    │
│  │  └──────────────────────────────────────────────────────────┘    │    │
│  │                                                                  │    │
│  │  ┌──────────────────────────────────────────────────────────┐    │    │
│  │  │  ALL KUDOS Section (flex row, gap: 40px)                  │    │    │
│  │  │  "Sun* Annual Awards 2025" subtitle                       │    │    │
│  │  │  "ALL KUDOS" heading                                      │    │    │
│  │  │  ┌──────────────────┐  ┌──────────────────────────────┐  │    │    │
│  │  │  │  Kudos Feed       │  │  Sidebar (right)             │  │    │    │
│  │  │  │  (flex-1)         │  │  (fixed width ~350px)        │  │    │    │
│  │  │  │                   │  │                              │  │    │    │
│  │  │  │  ┌─────────────┐  │  │  ┌────────────────────────┐ │  │    │    │
│  │  │  │  │ KudoPost 1  │  │  │  │ Stats Summary          │ │  │    │    │
│  │  │  │  │ sender→recv │  │  │  │ Kudos received: 25     │ │  │    │    │
│  │  │  │  │ content     │  │  │  │ Kudos sent: 25         │ │  │    │    │
│  │  │  │  │ gallery     │  │  │  │ Hearts received: 25    │ │  │    │    │
│  │  │  │  │ hashtags    │  │  │  │ ──────────────         │ │  │    │    │
│  │  │  │  │ ❤ 1000 Copy │  │  │  │ Secret Box opened: 25  │ │  │    │    │
│  │  │  │  └─────────────┘  │  │  │ Secret Box remaining:25│ │  │    │    │
│  │  │  │  gap: 40px        │  │  │ [Mở Secret Box 🎁]     │ │  │    │    │
│  │  │  │  ┌─────────────┐  │  │  └────────────────────────┘ │  │    │    │
│  │  │  │  │ KudoPost 2  │  │  │                              │  │    │    │
│  │  │  │  └─────────────┘  │  │  ┌────────────────────────┐ │  │    │    │
│  │  │  │  ...more posts... │  │  │ 10 SUNNER NHẬN QUÀ     │ │  │    │    │
│  │  │  │                   │  │  │ MỚI NHẤT               │ │  │    │    │
│  │  │  │                   │  │  │ • Huynh Duong Xuan     │ │  │    │    │
│  │  │  │                   │  │  │ • Huynh Duong Xuan     │ │  │    │    │
│  │  │  │                   │  │  │ • ...5 more            │ │  │    │    │
│  │  │  └──────────────────┘  │  └──────────────────────────┘ │  │    │    │
│  │  └──────────────────────────────────────────────────────────┘    │    │
│  └──────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐    │
│  │  Footer (1440px, border-top: #2E3940)                            │    │
│  │  [Logo] [Nav links] [Copyright]                                  │    │
│  └──────────────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### KV Banner (Hero)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13432 | — |
| width | 100% (1440px) | `width: 100%` |
| height | 512px | `height: 512px` |
| background | Cover image | `background-size: cover; background-position: center` |
| overlay | linear-gradient(25deg, #00101A 14.74%, transparent 47.8%) | `background: linear-gradient(...)` |

**Title "Hệ thống ghi nhận và cảm ơn":**

| Property | Value |
|----------|-------|
| font | Montserrat, 16px, 700, line-height 24px |
| color | #FFFFFF |

**KUDOS Logo:**

| Property | Value |
|----------|-------|
| font | SVN-Gotham, 57px, 700 |
| color | #FFF8E1 |
| text-shadow | gold glow |

---

### Kudos Input Bar (Pill)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13449 | — |
| width | ~50% of container | `flex: 1` |
| height | 56px | `height: 56px` |
| padding | 16px 24px | `padding: 16px 24px` |
| background | transparent | — |
| border | 1px solid #FFEA9E | `border: 1px solid #FFEA9E` |
| border-radius | 100px | `border-radius: 100px` |
| font | Montserrat, 14px, 400 | — |
| color | rgba(255, 234, 158, 0.4) (placeholder) | — |
| cursor | pointer | Opens dialog on click |

### Search Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:14833 | — |
| width | ~40% of container | `flex: 1` |
| height | 56px | `height: 56px` |
| padding | 16px 24px | — |
| background | transparent | — |
| border | 1px solid #2E3940 | `border: 1px solid #2E3940` |
| border-radius | 100px | `border-radius: 100px` |
| icon | 🔍 search icon, left | — |
| placeholder | "Tìm kiếm profile Sunner" | — |

---

### Section Header (reused for Highlight, Spotlight, All Kudos)

| Property | Value |
|----------|-------|
| subtitle | "Sun* Annual Awards 2025", Montserrat, 14px, 700, #FFFFFF, tracking 0.25px |
| divider | 1px solid #2E3940, full-width below subtitle |
| heading | SVN-Gotham (fallback Montserrat), 36px, 700, #FFEA9E (or use heading styles) |

---

### Highlight Kudos Carousel

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13461 | — |
| display | horizontal scroll / carousel | `display: flex; overflow: hidden` |
| card-width | ~350px per card | — |
| visible-cards | 3 center + 2 peek sides | — |
| gap | 24px between cards | `gap: 24px` |

**Filter Buttons (Hashtag, Phòng ban):**

| Property | Value |
|----------|-------|
| **Node IDs** | 2940:13459, 2940:13460 |
| padding | 8px 16px |
| border | 1px solid #2E3940 |
| border-radius | 8px |
| font | Montserrat, 14px, 700 |
| color | #FFFFFF |
| icon | ChevronDown, right side |

**Carousel Navigation Arrows:**

| Property | Value |
|----------|-------|
| **Node IDs** | 2940:13468 (next), 2940:13470 (prev) |
| size | 48×48px |
| background | rgba(0,0,0,0.5) |
| border-radius | 100px (circle) |
| icon | Chevron left/right, white |

**Carousel Pagination:**

| Property | Value |
|----------|-------|
| **Node ID** | 2940:13471 |
| display | flex row, gap: 8px, center |
| text | "2/5" format, Montserrat, 16px, 700, #FFFFFF |
| arrows | ◀ ▶ buttons, 24px |

---

### Highlight Kudo Card

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13465 | — |
| width | ~350px | — |
| background | #00101A or dark variant | — |
| border | 1px solid #2E3940 | — |
| border-radius | 24px | `border-radius: 24px` |
| overflow | hidden | — |

**Card Content:**
- **Sender/Receiver row**: Avatar (40px circle) + Name + Department + Arrow icon between
- **Video/Image preview**: Full-width, ~200px height
- **Timestamp**: "18:00 - 10/30/2025", 14px, #999
- **Category badge**: "IDOL GIỚI TRẺ", 14px, 700, #FFEA9E
- **Content text**: 14px, 400, #FFFFFF, max 3 lines truncated
- **Hashtags**: "#Dedicated #Inspiring...", 14px, 700, #FFEA9E
- **Action bar**: ❤ 1,000 (heart count) | "Copy Link" | "Xem chi tiết ↗"

---

### Spotlight Board

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:14174 | — |
| width | 100% (1152px) | — |
| height | ~620px | — |
| background | rgba(9, 36, 50, 0.5) + dark gradient | — |
| border-radius | 24px | `border-radius: 24px` |
| overflow | hidden | — |

**"388 KUDOS" Counter:**

| Property | Value |
|----------|-------|
| **Node ID** | 3007:17482 |
| font | SVN-Gotham, ~140px, 700 |
| color | rgba(255, 234, 158, 0.4) (semi-transparent gold) |

**Name Word Cloud:**
- Names scattered at various sizes (6px–20px), Montserrat
- Colors: #FFEA9E (highlighted), #FFFFFF (normal), gold glow on highlighted
- Interactive: hover shows name details

**Pan/Zoom Control:**

| Property | Value |
|----------|-------|
| **Node ID** | 3007:17479 |
| position | top-right corner |
| icon | zoom/pan control icon |

---

### Kudo Post Card (All Kudos Feed)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3127:21871 (and variants) | — |
| width | 100% of feed column | — |
| padding | 32px | `padding: 32px` |
| background | transparent | — |
| border-bottom | 1px solid #2E3940 | `border-bottom: 1px solid #2E3940` |

**Sender Block:**

| Property | Value |
|----------|-------|
| **Node ID** | I3127:21871;256:4858 |
| avatar | 48px circle |
| name | Montserrat, 14px, 700, #FFFFFF |
| department | Montserrat, 14px, 400, #999 |
| badge | star rating (e.g., ⭐⭐⭐), 14px |

**Arrow Icon (Sender → Receiver):**

| Property | Value |
|----------|-------|
| size | 24px |
| color | #FFFFFF |

**Receiver Block:**

| Property | Value |
|----------|-------|
| **Node ID** | I3127:21871;256:4860 |
| Same structure as Sender | — |

**Video/Media Indicator:**

| Property | Value |
|----------|-------|
| play button | ▶ circle overlay on thumbnail |
| thumbnail | rounded, 16:9 ratio |

**Timestamp:**

| Property | Value |
|----------|-------|
| font | Montserrat, 14px, 400, #999 |
| format | "18:00 - 10/30/2025" |

**Category Badge:**

| Property | Value |
|----------|-------|
| font | Montserrat, 14px, 700, #FFEA9E |
| text | e.g., "IDOL GIỚI TRẺ" |

**Content Text:**

| Property | Value |
|----------|-------|
| font | Montserrat, 14px, 400, #FFFFFF |
| max-lines | expandable, initially ~3-4 lines |

**Image Gallery:**

| Property | Value |
|----------|-------|
| display | flex row, flex-wrap |
| image-size | ~80px squares |
| border-radius | 8px |
| gap | 8px |

**Hashtags:**

| Property | Value |
|----------|-------|
| **Node ID** | I3127:21871;256:5158 |
| font | Montserrat, 14px, 700, #FFEA9E |
| display | inline, space-separated |
| max | 5 visible, overflow "..." |

**Action Bar:**

| Property | Value |
|----------|-------|
| **Heart button** | ❤ icon + count "1,000", Montserrat, 14px, 700 |
| heart-unfilled | gray outline |
| heart-filled | #D4271D solid |
| **Copy Link** | "Copy Link" + 🔗 icon, 14px, 700, #FFFFFF |

---

### Stats Sidebar (Right Panel)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13488 | — |
| width | ~350px | `width: 350px` |
| position | sticky | `position: sticky; top: 100px` |

**Stats Summary Block:**

| Property | Value |
|----------|-------|
| **Node ID** | 2940:13489 |
| layout | flex column, gap: 16px |
| stat-row | label (14px, 400, #FFF) + value (24px, 700, #FFEA9E), flex row justify-between |

**Stats Items:**
- Số Kudos bạn nhận được: **25**
- Số Kudos bạn đã gửi: **25**
- Số tim bạn nhận được 🧡: **25**
- ── divider ──
- Số Secret Box bạn đã mở: **25**
- Số Secret Box chưa mở: **25**

**"Mở Secret Box" Button:**

| Property | Value |
|----------|-------|
| **Node ID** | 2940:13497 |
| width | 100% |
| padding | 12px 24px |
| background | #FFEA9E |
| color | #00101A |
| font | Montserrat, 14px, 700 |
| border-radius | 8px |
| icon | 🎁 gift emoji, right side |

---

### 10 Sunner Nhận Quà Section

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13510 | — |
| title | "10 SUNNER NHẬN QUÀ MỚI NHẤT", 14px, 700, #FFEA9E |

**Sunner Item:**

| Property | Value |
|----------|-------|
| avatar | 32px circle, gold border |
| name | Montserrat, 14px, 700, #FFFFFF |
| info | "Nhận được 1 ấn phẩm SAA", 14px, 400, #999 |
| badge dot | 8px circle, #D4271D (red) or #FFEA9E (gold) |

---

## Component Hierarchy with Styles

```
Page (bg: #00101A)
├── Header (reuse, "Sun* Kudos" = active)
│
├── KV Banner (1440×512px, cover image, gradient overlay)
│   ├── Title "Hệ thống ghi nhận và cảm ơn" (16px, #FFF)
│   ├── KUDOS Logo (SVN-Gotham, 57px, #FFF8E1)
│   ├── Input Bar (pill, border: #FFEA9E, radius: 100px) — opens compose dialog
│   └── Search Bar (pill, border: #2E3940, radius: 100px, 🔍 icon)
│
├── Content Area (max-w: 1152px, mx: auto, px: 144px)
│   │
│   ├── HIGHLIGHT KUDOS Section
│   │   ├── Section Header (subtitle + divider + heading)
│   │   ├── Filter Row [Hashtag ▾] [Phòng ban ▾]
│   │   ├── Carousel (5 Highlight Kudo Cards)
│   │   │   ├── ◀ Prev Arrow
│   │   │   ├── Kudo Cards (×5, 350px each, rounded-3xl, border)
│   │   │   │   ├── Sender + Arrow + Receiver row
│   │   │   │   ├── Media preview
│   │   │   │   ├── Timestamp + Category
│   │   │   │   ├── Content (truncated)
│   │   │   │   ├── Hashtags
│   │   │   │   └── Actions (❤ count, Copy Link, Xem chi tiết)
│   │   │   └── ▶ Next Arrow
│   │   └── Pagination (◀ 2/5 ▶)
│   │
│   ├── SPOTLIGHT BOARD Section
│   │   ├── Section Header
│   │   └── Interactive Board (1152×620px, dark bg, rounded-3xl)
│   │       ├── "388 KUDOS" large counter (140px, gold-40)
│   │       ├── Name Word Cloud (scattered, interactive)
│   │       ├── Search Bar (top-left)
│   │       └── Pan/Zoom Controls (top-right)
│   │
│   └── ALL KUDOS Section (flex row, gap: 40px)
│       ├── Section Header (full width)
│       ├── Kudos Feed (flex-1, flex-col, gap: 40px)
│       │   └── KudoPost (×n, border-bottom divider)
│       │       ├── Sender/Receiver row (avatars + names + arrow)
│       │       ├── Media (video thumbnail with play)
│       │       ├── Timestamp + Category badge
│       │       ├── Content text
│       │       ├── Image gallery (flex wrap, 80px squares)
│       │       ├── Hashtags (#FFEA9E, inline)
│       │       └── Action bar (❤ count + Copy Link)
│       │
│       └── Stats Sidebar (350px, sticky top-100)
│           ├── Stats Summary (6 rows + divider + button)
│           └── 10 Sunner Nhận Quà (avatar list)
│
└── Footer (reuse)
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
| Content Area | padding: 16px |
| Highlight Carousel | 1 card visible, swipe gesture |
| Spotlight Board | height: 400px, simplified view |
| All Kudos | single column, sidebar hidden |
| Stats Sidebar | moves to top or bottom of feed |
| KV Banner | height: 350px, stacked inputs |
| Filter buttons | full-width, stacked |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Content Area | padding: 24px |
| Highlight Carousel | 2 cards visible |
| All Kudos | feed full-width, sidebar below |
| Spotlight Board | height: 500px |

#### Desktop (≥ 1024px)

| Component | Changes |
|-----------|---------|
| All components | As designed (default) |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| PencilIcon | 24×24 | #FFEA9E | Kudos input bar prefix |
| SearchIcon | 20×20 | #999 | Search bar prefix |
| ChevronDownIcon | 16×16 | #FFFFFF | Filter dropdown arrows |
| ChevronLeftIcon | 24×24 | #FFFFFF | Carousel prev |
| ChevronRightIcon | 24×24 | #FFFFFF | Carousel next |
| HeartIcon | 20×20 | #D4271D / #999 | Like button (filled/outline) |
| LinkIcon | 20×20 | #FFFFFF | Copy link button |
| ArrowRightIcon | 24×24 | #FFFFFF | Sender → Receiver arrow |
| PlayIcon | 48×48 | #FFFFFF | Video play overlay |
| GiftIcon | 20×20 | #00101A | Secret Box button |
| ZoomIcon | 24×24 | #FFFFFF | Spotlight pan/zoom |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Carousel | transform (translateX) | 400ms | ease-in-out | Arrow click |
| Heart button | color, scale | 200ms | ease-out | Click |
| Filter dropdown | opacity, max-height | 200ms | ease-in-out | Toggle |
| Spotlight names | opacity, scale | 300ms | ease-out | Hover |
| Kudo card hover | box-shadow | 200ms | ease-in-out | Hover |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS | React Component |
|----------------|---------------|----------------|-----------------|
| KV Banner | 2940:13432 | `relative w-full h-[512px] bg-cover` | `<KudosHeroBanner />` |
| Kudos Input | 2940:13449 | `border border-[#FFEA9E] rounded-full px-6 py-4` | `<KudosInputBar />` (client) |
| Search Bar | 2940:14833 | `border border-[#2E3940] rounded-full px-6 py-4` | `<SearchBar />` (client) |
| Highlight Section | 2940:13451 | `flex flex-col gap-6` | `<HighlightKudos />` |
| Carousel | 2940:13461 | `flex overflow-hidden` | `<KudosCarousel />` (client) |
| Kudo Card (highlight) | 2940:13465 | `rounded-3xl border border-[#2E3940]` | `<HighlightKudoCard />` |
| Spotlight Board | 2940:14174 | `rounded-3xl bg-[rgba(9,36,50,0.5)]` | `<SpotlightBoard />` (client) |
| All Kudos Section | 2940:13475 | `flex gap-10` | `<AllKudosSection />` |
| Kudo Post | 3127:21871 | `py-8 border-b border-[#2E3940]` | `<KudoPost />` |
| Stats Sidebar | 2940:13488 | `sticky top-[100px] w-[350px]` | `<KudosStatsSidebar />` (client) |
| Heart Button | I3127:21871;256:5175 | `flex items-center gap-1` | `<HeartButton />` (client) |
| Section Header | 2940:13476 | `flex flex-col gap-4` | `<SectionHeader />` |
| Footer | — | Reuse existing | `<Footer />` |

---

## Notes

- All colors should use CSS variables for theming support
- Prefer Tailwind utility classes (project uses TailwindCSS 4.x)
- All icons **MUST BE** Icon Components (not SVG files or img tags)
- Font: Montserrat loaded via Google Fonts (next/font with Vietnamese subset)
- SVN-Gotham font for display headings — fallback to Montserrat if unavailable
- Spotlight Board is highly interactive — consider canvas or SVG-based rendering
- Carousel requires client-side state for slide management
- Heart button requires real-time state (optimistic updates)
- Stats sidebar values come from API (user-specific data)
- "Mở Secret Box" button navigates to secret box opening flow
- Kudos feed may need infinite scroll / pagination
- Highlight Kudos are top-liked posts, filtered by hashtag and department
