# Design Style: Homepage SAA

**Frame ID**: `2167:9026`
**Frame Name**: `Homepage SAA`
**Extracted At**: 2026-03-10

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-page-bg | #00101A | 100% | Page background `rgba(0, 16, 26, 1)` |
| --color-header-bg | #101417 | 80% | Header background `rgba(16, 20, 23, 0.8)` |
| --color-primary-gold | #FFEA9E | 100% | Primary gold — CTA buttons, selected nav, accents `rgba(255, 234, 158, 1)` |
| --color-secondary-btn-bg | rgba(255, 234, 158, 0.10) | 10% | Secondary/outline button background |
| --color-text-primary | #FFFFFF | 100% | Primary text on dark backgrounds |
| --color-text-heading | #FFFFFF | 100% | Section headings (gradient fill on some) |
| --color-text-gold | #FFEA9E | 100% | Selected nav links, accent text |
| --color-border | #998C5F | 100% | Button borders, dividers |
| --color-divider | #2E3940 | 100% | Section dividers `rgba(46, 57, 64, 1)` |
| --color-notification-badge | #D4271D | 100% | Notification badge dot `rgba(212, 39, 29, 1)` |
| --color-kudos-text | #DBD1C1 | 100% | Kudos section text `rgba(219, 209, 193, 1)` |
| --color-hero-gradient | linear-gradient(12deg, ...) | - | Hero overlay: `linear-gradient(12deg, #00101A 23.7%, rgba(0, 18, 29, 0.46) 38.34%, rgba(0, 19, 32, 0.00) 48.92%)` |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-nav-selected | Montserrat | 14px | 700 | 20px | 0.1px |
| --text-nav-normal | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-body-content | Montserrat | 20px | 700 | 32px | 0 |
| --text-section-caption | Montserrat | 24px | 700 | 32px | 0 |
| --text-body-article | Montserrat | 24px | 700 | 32px | 0 |
| --text-copyright | Montserrat Alternates | 16px | 700 | 24px | 0 |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-page-padding-x | 144px | Main content horizontal padding |
| --spacing-page-padding-y | 96px | Main content vertical padding |
| --spacing-header-padding | 12px 144px | Header padding |
| --spacing-section-gap | 120px | Gap between major page sections |
| --spacing-subsection-gap | 80px | Gap between subsections (e.g. header + award grid) |
| --spacing-content-gap | 40px | Gap within hero section items |
| --spacing-field-gap | 32px | Gap between content elements |
| --spacing-button-gap | 40px | Gap between CTA buttons |
| --spacing-nav-gap | 24px | Gap between header nav items |
| --spacing-footer-padding | 40px 90px | Footer padding |
| --spacing-footer-nav-gap | 48px | Gap between footer nav links |
| --spacing-award-row-gap | 80px | Gap between award cards in a row |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-button-cta | 8px | CTA buttons (About Awards, About Kudos) |
| --radius-button-nav | 4px | Nav buttons, icon buttons |
| --radius-button-pill | 100px | Widget floating button |
| --radius-content-block | 8px | Content text block |
| --radius-kudos-card | 16px | Sun* Kudos card |
| --border-secondary | 1px solid #998C5F | Secondary button border, user icon border |
| --border-nav-selected | 1px solid #FFEA9E | Bottom border for selected nav item |
| --border-divider | 1px solid #2E3940 | Footer top border, section dividers |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-glow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Widget button, gold text glow |
| --shadow-text-glow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Selected nav text shadow |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 1512px | Design width (desktop) |
| height | 4480px | Full page height |
| background | #00101A | Dark navy background |

### Page Structure

| Property | Value | Notes |
|----------|-------|-------|
| Content max-width | 1224px | Inner content area (1512 - 144*2 padding) |
| padding-x | 144px | Horizontal page padding |
| padding-y | 96px | Vertical content padding |
| section-gap | 120px | Between major sections |

### Layout Structure (ASCII)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Page (1512px wide, bg: #00101A)                                            │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │  A1: Header (1512×80px, bg: rgba(16,20,23,0.8), px:144, fixed)     │    │
│  │  Logo(52×48) | Nav: About SAA | Awards Info | Sun* Kudos            │    │
│  │  Right: Notification(40×40) | Language(108×56) | Profile(40×40)     │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │  B: Hero / Keyvisual (1512×1392px, background image + gradient)     │    │
│  │  ┌─────────────────────────────────────────────────────────────┐    │    │
│  │  │  ROOT FURTHER Logo (451×200px)                               │    │    │
│  │  │                                                              │    │    │
│  │  │  B1: Countdown (gap: 16px)                                   │    │    │
│  │  │    "Coming soon" label                                       │    │    │
│  │  │    [DD] DAYS  [HH] HOURS  [MM] MINUTES                      │    │    │
│  │  │                                                              │    │    │
│  │  │  B2: Event Info (637×64px, gap: 8px)                         │    │    │
│  │  │    Time: 26/12/2025 | Venue: Âu Cơ Art Center               │    │    │
│  │  │    Livestream note                                           │    │    │
│  │  │                                                              │    │    │
│  │  │  B3: CTA Buttons (570×60px, gap: 40px)                      │    │    │
│  │  │    [ABOUT AWARDS ↗] [ABOUT KUDOS ↗]                         │    │    │
│  │  └─────────────────────────────────────────────────────────────┘    │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │  B4: Content Block (1152×1219px, p: 120px 104px, radius: 8px)      │    │
│  │  ROOT FURTHER logo text + description paragraphs                    │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │  C: Awards Section (1224px wide)                                    │    │
│  │  C1: Header "Sun* annual awards 2025" / "Hệ thống giải thưởng"     │    │
│  │  ────────────────── divider ──────────────────                      │    │
│  │  C2: Award Grid (3 columns, gap: 80px)                             │    │
│  │  Row 1: [Top Talent] [Top Project] [Top Project Leader]            │    │
│  │  Row 2: [Best Manager] [Signature Creator] [MVP]                   │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │  D: Sun* Kudos Banner (1224×500px, radius: 16px)                    │    │
│  │  Left: "Phong trào ghi nhận" / "Sun* Kudos" / desc / CTA           │    │
│  │  Right: KUDOS logo + illustration                                   │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │  7: Footer (1512px, p: 40px 90px, border-top: 1px #2E3940)         │    │
│  │  Logo(69×64) | About SAA | Awards Info | Sun* Kudos | Tiêu chuẩn   │    │
│  │  Right: "Bản quyền thuộc về Sun* © 2025"                           │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                             │
│  6: Widget Button (106×64px, pill, fixed bottom-right, gold glow)       │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Header (A1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9091 | - |
| width | 1512px (full) | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| background | rgba(16, 20, 23, 0.8) | `background: rgba(16, 20, 23, 0.8)` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| position | fixed top | `position: fixed; top: 0; z-index: 50` |

---

### Logo (A1.1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;178:1033 | - |
| width | 52px | `width: 52px` |
| height | 48px | `height: 48px` |
| content | Image (SAA logo) | `<Image>` |

---

### Nav Link — Selected State (A1.2)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;186:1579 | - |
| padding | 16px | `padding: 16px` |
| border-bottom | 1px solid #FFEA9E | `border-bottom: 1px solid #FFEA9E` |
| font-family | Montserrat | `font-family: 'Montserrat'` |
| font-size | 14px | `font-size: 14px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 20px | `line-height: 20px` |
| letter-spacing | 0.1px | `letter-spacing: 0.1px` |
| color | #FFEA9E | `color: #FFEA9E` |
| text-shadow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Gold glow |

**States:**
| State | Changes |
|-------|---------|
| Selected | color: #FFEA9E, border-bottom: 1px solid #FFEA9E, text-shadow glow |
| Hover | background: rgba(255,234,158,0.1), border-radius: 4px |
| Normal | color: #FFF, no border-bottom, no glow |

---

### Nav Link — Hover State (A1.3)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;186:1587 | - |
| width | 173px | `width: auto` |
| height | 52px | `height: 52px` |
| padding | 16px | `padding: 16px` |
| border-radius | 4px | `border-radius: 4px` |
| font-family | Montserrat | `font-family: 'Montserrat'` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| letter-spacing | 0.15px | `letter-spacing: 0.15px` |
| color | #FFF | `color: #FFF` |

---

### Notification Button (A1.6)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;186:2101 | - |
| width | 40px | `width: 40px` |
| height | 40px | `height: 40px` |
| padding | 10px | `padding: 10px` |
| border-radius | 4px | `border-radius: 4px` |
| background | transparent | `background: transparent` |
| badge | 8px dot, #D4271D | Absolute positioned, border-radius: 100px |

---

### Language Selector (A1.7)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;186:1696 | - |
| width | 108px | `width: 108px` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| border-radius | 4px | `border-radius: 4px` |
| gap | 2px | `gap: 2px` |

---

### User Profile Button (A1.8)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;186:1597 | - |
| width | 40px | `width: 40px` |
| height | 40px | `height: 40px` |
| padding | 10px | `padding: 10px` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 4px | `border-radius: 4px` |
| background | transparent | `background: transparent` |

---

### Hero / Keyvisual (B)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9027 | - |
| width | 1512px (full) | `width: 100%` |
| height | 1392px | `min-height: 100vh` (adjust) |
| background | Image + gradient overlay | Background image with gradient overlay |

**Gradient overlay:**
```css
background: linear-gradient(12deg, #00101A 23.7%, rgba(0, 18, 29, 0.46) 38.34%, rgba(0, 19, 32, 0.00) 48.92%);
```

---

### Hero Content Area

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9031 | - |
| width | 1224px | `max-width: 1224px` |
| gap | 40px | `gap: 40px` |
| display | flex column | `display: flex; flex-direction: column` |
| align-items | flex-start | `align-items: flex-start` |

---

### ROOT FURTHER Logo

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2788:12911 | - |
| width | 451px | `width: 451px` |
| height | 200px | `height: 200px` |
| content | Image (SVG/PNG logo) | `<Image>` |

---

### Countdown Section (B1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9035 | - |
| width | 1224px | `width: 100%` |
| height | 176px | Auto |
| gap | 16px | `gap: 16px` |
| display | flex column | `display: flex; flex-direction: column` |

---

### CTA Button — Primary (B3.1 ABOUT AWARDS)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9063 | - |
| width | 276px | `width: auto` |
| height | 60px | `height: 60px` |
| padding | 16px 24px | `padding: 16px 24px` |
| background | #FFEA9E | `background: #FFEA9E` |
| border-radius | 8px | `border-radius: 8px` |
| gap | 8px | `gap: 8px` |
| display | flex | `display: flex; align-items: center` |
| font | Montserrat 16px 700 | `font-weight: 700` |
| color | #00101A | `color: #00101A` |

**States:**
| State | Changes |
|-------|---------|
| Default (Normal) | border: 1px solid #998C5F, bg: rgba(255,234,158,0.1) |
| Hover | bg: #FFEA9E, color: #00101A |

---

### CTA Button — Secondary (B3.2 ABOUT KUDOS)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9064 | - |
| padding | 16px 24px | `padding: 16px 24px` |
| background | rgba(255, 234, 158, 0.10) | `background: rgba(255, 234, 158, 0.10)` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 8px | `border-radius: 8px` |
| gap | 8px | `gap: 8px` |
| font | Montserrat 16px 700 | `font-weight: 700` |
| color | #FFF | `color: #FFF` |

**States:**
| State | Changes |
|-------|---------|
| Normal | As described above |
| Hover | bg: #FFEA9E, color: #00101A (same as B3.1 hover) |

---

### Content Block (B4)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:10152 | - |
| width | 1152px | `max-width: 1152px` |
| padding | 120px 104px | `padding: 120px 104px` |
| gap | 32px | `gap: 32px` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex column center | `display: flex; flex-direction: column; align-items: center` |

**Article text:**
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 24px |
| font-weight | 700 |
| line-height | 32px |
| color | #FFF |
| text-align | justified |

**Quote/highlight text:**
| Property | Value |
|----------|-------|
| font-size | 20px |
| font-weight | 700 |
| line-height | 32px |
| color | #FFF |
| text-align | center |

---

### Awards Section Header (C1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9069 | - |
| width | 1224px | `width: 100%` |
| gap | 16px | `gap: 16px` |
| display | flex column | `flex-direction: column` |

**Caption text "Sun* annual awards 2025":**
| Property | Value |
|----------|-------|
| font-size | 24px |
| font-weight | 700 |
| line-height | 32px |
| color | #FFF |

**Divider:**
| Property | Value |
|----------|-------|
| width | 1224px |
| height | 1px |
| background | #2E3940 |

---

### Award Card (C2.x)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9075 (Top Talent as reference) | - |
| width | ~354px (1224 / 3 - gaps) | `flex: 1` in 3-column grid |
| display | flex column | `flex-direction: column` |

**Card Image:**
| Property | Value |
|----------|-------|
| aspect-ratio | 1:1 (square) |
| border-radius | rounded corners |
| effect | Golden glow ring |

**Card Title:**
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-weight | 700 |
| color | #FFF |

**Card Description:**
| Property | Value |
|----------|-------|
| color | #FFF (lighter) |
| max-lines | 2 (with ellipsis) |

**Card Link "Chi tiết":**
| Property | Value |
|----------|-------|
| color | #FFEA9E |
| icon | arrow-up-right (↗) 24×24 |

**States:**
| State | Changes |
|-------|---------|
| Default | Normal display |
| Hover | Slight elevation, glow effect on border |

---

### Award Grid (C2)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 5005:14974 | - |
| width | 1224px | `width: 100%` |
| display | 3-column grid | `grid-template-columns: repeat(3, 1fr)` |
| row-gap | ~80px | `row-gap: 80px` |
| column-gap | 80px | `column-gap: 80px` |
| rows | 2 rows × 3 cards = 6 cards total | - |

---

### Sun* Kudos Banner (D1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3390:10349 | - |
| width | 1224px | `width: 100%` |
| height | 500px | `height: 500px` |
| border-radius | 16px | `border-radius: 16px` |
| background | Image | Background image with card overlay |
| display | flex row | Two-column layout |

**Left Content (D2):**
| Property | Value |
|----------|-------|
| width | 457px |
| gap | 32px |
| display | flex column, justify: center |

**Kudos CTA Button:**
| Property | Value |
|----------|-------|
| style | Same as secondary CTA (B3.2) |
| text | "Chi tiết" + arrow icon |

---

### Footer (7)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 5001:14800 | - |
| width | 1512px (full) | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| border-top | 1px solid #2E3940 | `border-top: 1px solid #2E3940` |
| display | flex | `display: flex; align-items: center; justify-content: space-between` |

**Footer Logo:**
| Property | Value |
|----------|-------|
| width | 69px |
| height | 64px |

**Footer Nav links:**
| Property | Value |
|----------|-------|
| gap | 48px |
| style | Same as header nav |

**Copyright:**
| Property | Value |
|----------|-------|
| font-family | Montserrat Alternates |
| font-size | 16px |
| font-weight | 700 |
| line-height | 24px |
| color | #FFF |

---

### Widget Button (6)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 5022:15169 | - |
| width | 106px | `width: 106px` |
| height | 64px | `height: 64px` |
| padding | 16px | `padding: 16px` |
| background | #FFEA9E | `background: #FFEA9E` |
| border-radius | 100px | `border-radius: 100px` (pill) |
| box-shadow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Gold glow |
| position | fixed | `position: fixed; bottom: 20px; right: 19px` |
| gap | 8px | `gap: 8px` |
| display | flex | `display: flex; align-items: center` |

---

## Component Hierarchy with Styles

```
Page (bg: #00101A, full-width)
├── Header (h:80, bg: rgba(16,20,23,0.8), px:144, flex, justify-between, fixed)
│   ├── Left: Logo(52×48) + Nav(gap:24)
│   │   ├── NavLink-Selected (color: #FFEA9E, border-b: #FFEA9E, glow)
│   │   ├── NavLink-Hover (color: #FFF, bg: rgba(255,234,158,0.1), r:4px)
│   │   └── NavLink-Normal (color: #FFF)
│   └── Right: Notification(40×40) + Language(108×56) + Profile(40×40, border: #998C5F)
│
├── Hero (full-width, bg-image + gradient overlay, min-h: ~90vh)
│   ├── ROOT FURTHER Logo (451×200)
│   ├── Countdown (flex-col, gap:16)
│   │   ├── "Coming soon" (gold text)
│   │   └── Tiles: [DD]DAYS [HH]HOURS [MM]MINUTES
│   ├── Event Info (gap:8)
│   └── CTA Group (gap:40)
│       ├── Primary CTA (bg:#FFEA9E, r:8, px:24, h:60)
│       └── Secondary CTA (border:#998C5F, bg:rgba(255,234,158,0.1), r:8)
│
├── Content Block (max-w:1152, p:120px 104px, r:8, gap:32)
│   └── Article text (Montserrat 24px/32px bold, #FFF, justified)
│
├── Awards Section (w:1224)
│   ├── Header: Caption(24px) + Divider(1px #2E3940) + Title
│   └── Grid (3-col, gap:80)
│       └── AwardCard × 6
│           ├── Image (square, golden glow ring)
│           ├── Title (bold, #FFF)
│           ├── Description (2-line clamp)
│           └── "Chi tiết ↗" (color: #FFEA9E)
│
├── Kudos Banner (w:1224, h:500, r:16, bg-image)
│   ├── Content (w:457, gap:32, flex-col, justify-center)
│   │   ├── "Phong trào ghi nhận" label
│   │   ├── "Sun* Kudos" title
│   │   ├── Description text
│   │   └── CTA "Chi tiết" button
│   └── Illustration (right side)
│
├── Footer (full-w, p:40px 90px, border-top: #2E3940, flex, justify-between)
│   ├── Logo(69×64) + Nav links(gap:48)
│   └── "Bản quyền thuộc về Sun* © 2025" (Montserrat Alternates 16px)
│
└── Widget Button (fixed, bottom-right, 106×64, pill, bg:#FFEA9E, gold glow)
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
| Header | padding: 12px 16px, hamburger menu replaces nav links |
| Hero | padding: 24px 16px, ROOT FURTHER logo scales down |
| Countdown | Tiles stack or shrink |
| CTA Buttons | flex-direction: column, full-width |
| Content Block | padding: 40px 16px, font-size: 18px |
| Award Grid | grid-template-columns: repeat(2, 1fr), gap: 24px |
| Kudos Banner | flex-direction: column, h: auto |
| Footer | flex-direction: column, gap: 24px, text-align: center |
| Widget Button | width: 64px, hide text (icon only) |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Header | padding: 12px 40px |
| Content | padding: 60px 40px |
| Award Grid | grid-template-columns: repeat(2, 1fr) |
| Kudos Banner | width: 100%, max-width: 1224px |

#### Desktop (≥ 1024px)

| Component | Changes |
|-----------|---------|
| All | As designed (1512px reference) |

---

## Icon Specifications

| Icon Name | Size | Color | Usage | Node ID |
|-----------|------|-------|-------|---------|
| Logo (SAA) | 52×48 (header), 69×64 (footer) | - | Brand logo | I2167:9091;178:1033 |
| Arrow-Up-Right (↗) | 24×24 | #00101A / #FFF | CTA buttons, "Chi tiết" links | - |
| Bell (Notification) | 20×20 | #FFF | Header notification | I2167:9091;186:2101 |
| Notification Badge | 8×8 | #D4271D | Unread indicator | - |
| Chevron Down | 16×16 | #FFF | Language dropdown | - |
| User Profile | 24×24 | #FFF | User avatar/icon | I2167:9091;186:1597 |
| Pencil | ~24×24 | #00101A | Widget button left icon | - |
| SAA Mini | ~24×24 | #00101A | Widget button right icon | - |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Header | backdrop-filter, background | 200ms | ease-in-out | Scroll |
| Nav Links | color, border-bottom, background | 150ms | ease-in-out | Hover/Active |
| CTA Buttons | background-color, color, transform | 200ms | ease-out | Hover |
| Award Cards | transform, box-shadow | 200ms | ease-out | Hover |
| Countdown | number flip | 300ms | ease-in-out | Timer tick |
| Widget Button | transform, box-shadow | 150ms | ease-out | Hover |
| Page Sections | opacity, transform | 400ms | ease-out | Scroll into view |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Page Container | 2167:9026 | `bg-[#00101A] min-h-screen` | `<main>` |
| Header | 2167:9091 | `fixed top-0 w-full h-20 bg-[rgba(16,20,23,0.8)] backdrop-blur px-36 flex items-center justify-between z-50` | `<Header />` |
| Nav Link | I2167:9091;186:1579 | `px-4 py-4 font-montserrat text-sm font-bold tracking-[0.1px]` | `<NavLink />` |
| Hero Section | 2167:9027 | `relative w-full min-h-screen bg-cover bg-center` | `<HeroSection />` |
| Hero Gradient | 2167:9029 | `absolute inset-0 bg-gradient-to-b ...` | Overlay `<div>` |
| Countdown | 2167:9035 | `flex flex-col gap-4` | `<Countdown />` |
| CTA Primary | 2167:9063 | `h-[60px] px-6 py-4 bg-[#FFEA9E] rounded-lg flex items-center gap-2 font-bold text-[#00101A]` | `<Button variant="primary">` |
| CTA Secondary | 2167:9064 | `h-[60px] px-6 py-4 border border-[#998C5F] bg-[rgba(255,234,158,0.1)] rounded-lg flex items-center gap-2 font-bold text-white` | `<Button variant="secondary">` |
| Content Block | 3204:10152 | `max-w-[1152px] mx-auto p-[120px_104px] rounded-lg` | `<ContentBlock />` |
| Awards Header | 2167:9069 | `flex flex-col gap-4 w-full` | `<SectionHeader />` |
| Award Grid | 5005:14974 | `grid grid-cols-3 gap-20` | `<AwardGrid />` |
| Award Card | 2167:9075 | `flex flex-col group cursor-pointer` | `<AwardCard />` |
| Kudos Banner | 3390:10349 | `w-full h-[500px] rounded-2xl bg-cover overflow-hidden flex` | `<KudosBanner />` |
| Footer | 5001:14800 | `w-full px-[90px] py-10 border-t border-[#2E3940] flex items-center justify-between` | `<Footer />` |
| Widget Button | 5022:15169 | `fixed bottom-5 right-5 bg-[#FFEA9E] rounded-full px-4 h-16 flex items-center gap-2 shadow-[0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287]` | `<WidgetButton />` |

---

## Notes

- All fonts are Montserrat (body) and Montserrat Alternates (copyright only)
- Font loaded via `next/font/google` with Vietnamese subset (already configured in layout.tsx)
- Page uses a dark theme with gold (#FFEA9E) as primary accent
- Icons MUST be implemented as Icon Components, not SVG files or img tags
- Header should use `backdrop-blur` for glass effect on scroll
- Award card images have a golden ring glow effect — implement with CSS `box-shadow` or radial gradient
- Countdown timer should be configurable via environment variable (ISO-8601 datetime)
- "Coming soon" label hides when countdown reaches zero
- All media assets (logos, backgrounds, award images) use `MM_MEDIA_` prefix in Figma — these need to be exported and placed in `public/assets/`
