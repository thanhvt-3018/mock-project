# Design Style: Hệ thống giải thưởng (Awards Information)

**Frame ID**: `313:8436`
**Frame Name**: `Hệ thống giải`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Extracted At**: 2026-03-10

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-page-bg | #00101A | 100% | Page background (deep navy) |
| --color-gold-primary | #FFEA9E | 100% | Primary accent: headings, active states, borders, highlights |
| --color-gold-glow | #FAE287 | 100% | Gold glow in shadows and text-shadow |
| --color-white | #FFFFFF | 100% | Body text, secondary headings |
| --color-dark-slate | #2E3940 | 100% | Dividers, card backgrounds, borders |
| --color-header-bg | rgba(16, 20, 23, 0.8) | 80% | Header glassmorphism background |
| --color-red-accent | #D4271D | 100% | Notification badge |
| --color-beige | #DBD1C1 | 100% | Award count/unit label text |
| --color-muted-gold | #998C5F | 100% | Subtle borders (profile button) |
| --color-gold-10 | rgba(255, 234, 158, 0.1) | 10% | Hover backgrounds |
| --color-gradient-cover | linear-gradient(0deg, #00101A -4.23%, rgba(0, 19, 32, 0.00) 52.79%) | — | Keyvisual bottom overlay |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-display | SVN-Gotham | 57px | 700 | 64px | -0.25px |
| --text-heading-1 | Montserrat | 36px | 700 | 44px | 0.1px |
| --text-heading-2 | Montserrat | 24px | 700 | 32px | 0px |
| --text-body | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-body-regular | Montserrat | 16px | 400 | 24px | 0.15px |
| --text-caption | Montserrat | 14px | 700 | 20px | 0.1px |
| --text-hero-large | Montserrat | 96.16px | 700 | — | 0px |
| --text-nav-item | Montserrat | 14px | 700 | 20px | 0.25px |
| --text-copyright | Montserrat Alternates | 14px | 700 | 20px | 0px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-page-x | 144px | Horizontal page padding (1440→1152px content) |
| --spacing-section-y | 96px | Vertical section padding |
| --spacing-section-gap | 120px | Gap between major sections |
| --spacing-card-gap | 80px | Gap between award detail blocks |
| --spacing-content-gap | 40px | Gap within content areas |
| --spacing-md | 24px | Medium spacing (between elements) |
| --spacing-sm | 16px | Small spacing (inner padding, small gaps) |
| --spacing-xs | 8px | Tight spacing |
| --spacing-xxs | 4px | Minimal spacing (icon gaps) |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-card | 16px | Award detail blocks, containers |
| --radius-sm | 4px | Small elements, tags |
| --radius-pill | 24px | Pill-shaped buttons |
| --radius-full | 100px | Fully rounded badges |
| --border-gold | 0.955px solid #FFEA9E | Decorative gold outline (award images) |
| --border-muted-gold | 1px solid #998C5F | Subtle borders |
| --border-gold-bottom | 1px solid #FFEA9E | Active sidebar item underline |
| --border-divider | 1px solid #2E3940 | Section dividers |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-gold-glow | 0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287 | Gold glow on award images |
| --shadow-text-gold | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Gold glow on headings |
| --backdrop-blur | blur(32px) | Glassmorphism overlay effect |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| page-width | 1440px | Full design width |
| content-max-width | 1152px | 1440 - 2×144px padding |
| padding-x | 144px (desktop) | Reduces on smaller screens |
| padding-y | 96px | Top/bottom section padding |

### Page Structure

| Property | Value | Notes |
|----------|-------|-------|
| display | flex | Vertical page flow |
| flex-direction | column | Stacked sections |
| section-gap | 120px | Between major sections |

### Layout Structure (ASCII)

```
┌──────────────────────────────────────────────────────────────────────────┐
│  Page (1440px, bg: #00101A)                                              │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐    │
│  │  Header (1440×80px, fixed, glassmorphism, z-50)                  │    │
│  │  [Logo] [About SAA 2025] [Awards Info*] [Sun* Kudos] [🔔][VN▾][👤]│    │
│  └──────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐    │
│  │  Keyvisual Banner (1440×547px, bg-image, gradient overlay)       │    │
│  │  [ROOT FURTHER artwork — decorative, full-width cover]           │    │
│  └──────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐    │
│  │  Content Area (1152px, px: 144px, py: 96px)                      │    │
│  │                                                                  │    │
│  │  ┌──────────────────────────────────────────────────────────┐    │    │
│  │  │  KV Logo (1152×150px)                                    │    │    │
│  │  └──────────────────────────────────────────────────────────┘    │    │
│  │                         gap: 120px                               │    │
│  │  ┌──────────────────────────────────────────────────────────┐    │    │
│  │  │  Title Section (1152×129px)                              │    │    │
│  │  │  "Sun* Annual Awards 2025" (24px, white, center)         │    │    │
│  │  │  "Hệ thống giải thưởng SAA 2025" (57px, gold, center)   │    │    │
│  │  └──────────────────────────────────────────────────────────┘    │    │
│  │                         gap: 120px                               │    │
│  │  ┌──────────────────────────────────────────────────────────┐    │    │
│  │  │  Awards System (1152×4833px, flex row, gap: ~120px)      │    │    │
│  │  │  ┌────────┐  ┌────────────────────────────────────────┐  │    │    │
│  │  │  │Sidebar │  │  Award Detail Blocks (856px)           │  │    │    │
│  │  │  │(178px) │  │                                        │  │    │    │
│  │  │  │sticky  │  │  ┌────────────────────────────────┐    │  │    │    │
│  │  │  │        │  │  │ D.1 Top Talent                 │    │  │    │    │
│  │  │  │• Top   │  │  │ [img 336×336] [content]        │    │  │    │    │
│  │  │  │  Talent│  │  │ count: 10, 7M VNĐ              │    │  │    │    │
│  │  │  │• Top   │  │  └────────────────────────────────┘    │  │    │    │
│  │  │  │  Proj  │  │           gap: 80px                    │  │    │    │
│  │  │  │• Top PL│  │  ┌────────────────────────────────┐    │  │    │    │
│  │  │  │• Best M│  │  │ D.2 Top Project                │    │  │    │    │
│  │  │  │• Sig25 │  │  │ [img 336×336] [content]        │    │  │    │    │
│  │  │  │• MVP   │  │  └────────────────────────────────┘    │  │    │    │
│  │  │  │        │  │           ...4 more blocks...          │  │    │    │
│  │  │  └────────┘  └────────────────────────────────────────┘  │    │    │
│  │  └──────────────────────────────────────────────────────────┘    │    │
│  │                         gap: 120px                               │    │
│  │  ┌──────────────────────────────────────────────────────────┐    │    │
│  │  │  Sun* Kudos Banner (1152×500px)                          │    │    │
│  │  │  [bg-image] "Phong trào ghi nhận" "Sun* Kudos" [Chi tiết]│    │    │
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

### Keyvisual Banner

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8437 | — |
| width | 100% (1440px) | `width: 100%` |
| height | 547px | `height: 547px` |
| background | Cover image (image ID: 2167:5138) | `background-size: cover; background-position: center` |
| overlay | linear-gradient(0deg, #00101A -4.23%, transparent 52.79%) | `background: linear-gradient(...)` |
| position | relative | `position: relative` |

---

### Page Title Section

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8453 | — |
| width | 1152px | `max-width: 1152px` |
| height | 129px | `height: auto` |
| text-align | center | `text-align: center` |
| gap | 16px | `gap: 16px` |

**Subtitle "Sun* Annual Awards 2025":**

| Property | Value |
|----------|-------|
| font | Montserrat, 24px, 700, line-height 32px |
| color | #FFFFFF |
| letter-spacing | 0.5px |

**Main Title "Hệ thống giải thưởng SAA 2025":**

| Property | Value |
|----------|-------|
| font | SVN-Gotham, 57px, 700, line-height 64px |
| color | #FFEA9E |
| letter-spacing | -0.25px |
| text-shadow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 |

---

### Sidebar Menu

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 313:8459 | — |
| width | 178px | `width: 178px` |
| height | 448px | `height: auto` |
| position | sticky | `position: sticky; top: 100px` |
| display | flex column | `display: flex; flex-direction: column` |
| gap | 0 | Items touch each other |

**Menu Item (Normal State):**

| Property | Value |
|----------|-------|
| font | Montserrat, 14px, 700, line-height 20px |
| color | #FFFFFF |
| padding | 16px 0 |
| border-bottom | none |
| cursor | pointer |

**Menu Item (Active State):**

| Property | Value |
|----------|-------|
| color | #FFEA9E |
| border-bottom | 1px solid #FFEA9E |

**Menu Item (Hover State):**

| Property | Value |
|----------|-------|
| color | #FFEA9E |
| opacity | 0.8 |

---

### Award Detail Block

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | 313:8467 (D.1), 313:8468 (D.2), 313:8469 (D.3), 313:8470 (D.4), 313:8471 (D.5), 313:8510 (D.6) | — |
| width | 856px (desktop) | `width: 100%` |
| display | flex row | `display: flex; flex-direction: row` |
| gap | 40px | `gap: 40px` |
| padding | 0 | — |
| margin-bottom | 80px | Between blocks |

**Award Image Container:**

| Property | Value |
|----------|-------|
| **Node ID** | I313:8467;214:2525 |
| width | 336px |
| height | 336px |
| border | 0.955px solid #FFEA9E |
| border-radius | 16px |
| box-shadow | 0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287 |
| overflow | hidden |

**Award Content Section:**

| Property | Value |
|----------|-------|
| **Node ID** | I313:8467;214:2526 |
| flex | 1 |
| display | flex column |
| gap | 24px |

**Award Title:**

| Property | Value |
|----------|-------|
| font | Montserrat, 24px, 700, line-height 32px |
| color | #FFEA9E |
| letter-spacing | 0px |

**Award Description:**

| Property | Value |
|----------|-------|
| font | Montserrat, 14px, 700, line-height 20px |
| color | #FFFFFF |
| text-align | justified |
| letter-spacing | 0.1px |

**Award Count Row:**

| Property | Value |
|----------|-------|
| display | flex row, align-items: center, gap: 4px |
| icon | 📍 pin icon, 24×24px, gold |
| "Số lượng giải thưởng:" | Montserrat, 14px, 700, #FFFFFF |
| count value | Montserrat, 36px, 700, #FFEA9E, line-height 44px |
| unit label | Montserrat, 14px, 700, #DBD1C1 |

**Award Prize Row:**

| Property | Value |
|----------|-------|
| "Giá trị giải thưởng:" | Montserrat, 14px, 700, #FFFFFF |
| prize value | Montserrat, 36px, 700, #FFEA9E, line-height 44px |
| sub-label | Montserrat, 14px, 700, #DBD1C1 (e.g., "cho mỗi giải thưởng") |

---

### Sun* Kudos Banner

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 335:12023 | — |
| width | 1152px | `width: 100%` |
| height | 500px | `height: 500px` |
| background | Cover image (kudos-bg.png) | `background-size: cover` |
| border-radius | 16px | `border-radius: 16px` |
| padding | 40px 90px | `padding: 40px 90px` |
| display | flex row | `display: flex; align-items: center; justify-content: space-between` |

**"Phong trào ghi nhận" Label:**

| Property | Value |
|----------|-------|
| font | Montserrat, 16px, 700, line-height 24px |
| color | #FFFFFF |

**"Sun* Kudos" Title:**

| Property | Value |
|----------|-------|
| font | Montserrat, 36px, 700, line-height 44px |
| color | #FFEA9E |

**Description Text:**

| Property | Value |
|----------|-------|
| font | Montserrat, 14px, 700, line-height 20px |
| color | #FFFFFF |
| max-width | ~480px |

**"Chi tiết" Button:**

| Property | Value |
|----------|-------|
| **Node ID** | I335:12023;313:8426 |
| padding | 10px 16px |
| border | 1px solid #FFEA9E |
| border-radius | 4px |
| background | transparent |
| font | Montserrat, 14px, 700, line-height 20px |
| color | #FFEA9E |
| display | flex row, gap: 4px, align-items: center |
| icon | ArrowUpRightIcon (→) |

**"Chi tiết" Button Hover:**

| Property | Value |
|----------|-------|
| background | rgba(255, 234, 158, 0.1) |

---

## Component Hierarchy with Styles

```
Page (bg: #00101A)
├── Header (reuse from Homepage, "Awards Information" = active)
│
├── Keyvisual (1440×547px, cover image, gradient overlay bottom→top)
│
├── Content Area (max-w: 1152px, mx: auto, px: 144px, py: 96px, gap: 120px)
│   ├── KV Logo Section (1152×150px, center)
│   │
│   ├── Title Section (text-center, gap: 16px)
│   │   ├── Subtitle "Sun* Annual Awards 2025" (24px, #FFF, bold)
│   │   └── Heading "Hệ thống giải thưởng SAA 2025" (57px, #FFEA9E, SVN-Gotham, text-shadow)
│   │
│   ├── Awards System (flex-row, gap: ~120px)
│   │   ├── Sidebar (178px, sticky top-100px, flex-col)
│   │   │   ├── MenuItem "Top Talent" (14px, bold, active: #FFEA9E + border-bottom)
│   │   │   ├── MenuItem "Top Project"
│   │   │   ├── MenuItem "Top Project Leader"
│   │   │   ├── MenuItem "Best Manager"
│   │   │   ├── MenuItem "Signature 2025 - Creator"
│   │   │   └── MenuItem "MVP"
│   │   │
│   │   └── Detail Blocks (flex-1, flex-col, gap: 80px)
│   │       ├── AwardBlock "Top Talent" (flex-row, gap: 40px)
│   │       │   ├── Image (336×336, border: #FFEA9E, radius: 16px, gold-glow shadow)
│   │       │   └── Content (flex-1, flex-col, gap: 24px)
│   │       │       ├── Title (24px, #FFEA9E, bold)
│   │       │       ├── Description (14px, #FFF, justified)
│   │       │       ├── CountRow (📍 "Số lượng giải thưởng:" "10" "Đơn vị")
│   │       │       ├── PrizeLabel "Giá trị giải thưởng:" (14px, #FFF)
│   │       │       ├── PrizeValue "7.000.000 VNĐ" (36px, #FFEA9E)
│   │       │       └── PrizeSub "cho mỗi giải thưởng" (14px, #DBD1C1)
│   │       │
│   │       ├── AwardBlock "Top Project" (same structure)
│   │       ├── AwardBlock "Top Project Leader"
│   │       ├── AwardBlock "Best Manager"
│   │       ├── AwardBlock "Signature 2025 - Creator" (has 2 prize tiers)
│   │       └── AwardBlock "MVP"
│   │
│   └── Kudos Banner (1152×500px, bg-image, radius: 16px, p: 40px 90px)
│       ├── Left Content (flex-col, gap: 16px)
│       │   ├── Label "Phong trào ghi nhận" (16px, #FFF)
│       │   ├── Title "Sun* Kudos" (36px, #FFEA9E)
│       │   ├── Description (14px, #FFF, max-w: 480px)
│       │   └── Button "Chi tiết" (border: #FFEA9E, 14px, gold, radius: 4px)
│       └── Right: Kudos Logo/Image
│
└── Footer (reuse from Homepage)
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
| Content Area | padding: 16px, gap: 60px |
| Sidebar | display: none (hidden) |
| Award Block | flex-direction: column; image full-width |
| Award Image | width: 100%, max-width: 336px, mx: auto |
| Award Content | width: 100% |
| Title Section | heading font-size: 32px |
| Kudos Banner | flex-direction: column, padding: 24px, height: auto |
| Page padding | px: 16px |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Content Area | padding: 24px, gap: 80px |
| Sidebar | width: 150px, font-size: 13px |
| Award Block | gap: 24px |
| Award Image | width: 260px, height: 260px |
| Page padding | px: 40px |

#### Desktop (≥ 1024px)

| Component | Changes |
|-----------|---------|
| Content Area | max-width: 1152px, mx: auto, px: 144px |
| Sidebar | width: 178px, sticky |
| Award Block | full 2-column layout (image 336px + content flex-1) |
| All components | As designed (default) |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| Pin/Location icon | 24×24 | #FFEA9E | Award count indicator |
| ArrowUpRightIcon | 24×24 | #FFEA9E | "Chi tiết" button |
| BellIcon | 20×20 | #FFFFFF | Header notification (reuse) |
| ChevronDownIcon | 16×16 | #FFFFFF | Header language dropdown (reuse) |
| UserIcon | 24×24 | #FFFFFF | Header profile (reuse) |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Sidebar item | color, border-bottom | 200ms | ease-in-out | Click / Scroll |
| "Chi tiết" button | background-color | 150ms | ease-in-out | Hover |
| Scroll to section | scroll-position | 500ms | ease-in-out | Sidebar click |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS | React Component |
|----------------|---------------|----------------|-----------------|
| Keyvisual Banner | 313:8437 | `relative w-full h-[547px] bg-cover bg-center` | `<KeyvisualBanner />` |
| Title Section | 313:8453 | `text-center flex flex-col gap-4` | `<PageTitle />` |
| Sidebar Menu | 313:8459 | `sticky top-[100px] w-[178px] flex flex-col` | `<AwardsSidebar />` (client) |
| Award Block (×6) | 313:8467–313:8510 | `flex flex-row gap-10` | `<AwardDetailBlock />` |
| Award Image | I313:8467;214:2525 | `w-[336px] h-[336px] rounded-2xl border border-[#FFEA9E]` | Part of `<AwardDetailBlock />` |
| Award Content | I313:8467;214:2526 | `flex-1 flex flex-col gap-6` | Part of `<AwardDetailBlock />` |
| Kudos Banner | 335:12023 | `w-full h-[500px] rounded-2xl bg-cover p-10` | Reuse `<KudosBanner />` or variant |
| "Chi tiết" Button | I335:12023;313:8426 | `border border-[#FFEA9E] px-4 py-2.5 rounded text-[#FFEA9E]` | `<DetailButton />` |
| Header | 313:8440 | Reuse existing | `<Header />` (active="Awards Information") |
| Footer | 354:4323 | Reuse existing | `<Footer />` |

---

## Notes

- All colors should use CSS variables for theming support
- Prefer Tailwind utility classes (project uses TailwindCSS 4.x)
- All icons **MUST BE** Icon Components (not SVG files or img tags)
- Font: Montserrat loaded via Google Fonts (next/font with Vietnamese subset)
- SVN-Gotham font used only for the main page title — consider fallback to Montserrat if not available
- Ensure color contrast meets WCAG AA (4.5:1 for normal text) — gold on dark navy passes
- Award detail blocks alternate image position in design (left for odd, right for even in some cases) — verify against frame image
