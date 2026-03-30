# Design Style: Login

**Frame ID**: `662:14387`
**Frame Name**: `Login`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Extracted At**: 2026-03-12

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-page-bg | #00101A | 100% | Page background |
| --color-header-bg | #0B0F12 | 80% | Header background |
| --color-button-gold | #FFEA9E | 100% | Login button background |
| --color-button-text | #00101A | 100% | Login button text |
| --color-text-white | #FFFFFF | 100% | Body text, header text, footer text |
| --color-divider | #2E3940 | 100% | Footer top border |
| --color-gradient-start | #00101A | 100% | Left gradient overlay start |
| --color-gradient-bottom | #00101A | 100% | Bottom gradient overlay start |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-body-description | Montserrat | 20px | 700 | 40px | 0.5px |
| --text-button-login | Montserrat | 22px | 700 | 28px | 0px |
| --text-header-lang | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-footer-copyright | Montserrat Alternates | 16px | 700 | 24px | 0% |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-page-px | 144px | Page horizontal padding (desktop) |
| --spacing-hero-pt | 96px | Hero section top padding |
| --spacing-hero-pb | 96px | Hero section bottom padding |
| --spacing-content-gap | 80px | Gap between key visual and text/button group |
| --spacing-text-to-button | 24px | Gap between description text and login button |
| --spacing-header-px | 144px | Header horizontal padding (desktop) |
| --spacing-footer-px | 90px | Footer horizontal padding |
| --spacing-footer-py | 40px | Footer vertical padding |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-button | 8px | Login button border radius |
| --radius-header-lang | 4px | Language selector border radius |
| --border-footer | 1px solid #2E3940 | Footer top border |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 1440px | Desktop design width |
| height | 1024px | Full viewport height |
| background | #00101A | Dark base background |

### Layout Structure (ASCII)

```
┌──────────────────────────────────────────────────────────────────────┐
│  Page (1440×1024, bg: #00101A)                                       │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  C_Keyvisual (1441×1022, absolute, z:1)                        │  │
│  │  Background artwork image, covers full page                    │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  Gradient Overlay Left→Right (absolute, z:1)                   │  │
│  │  linear-gradient(90deg, #00101A 0%, #00101A 25.41%, transparent)│  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  Gradient Overlay Bottom→Top (absolute, z:1)                   │  │
│  │  linear-gradient(0deg, #00101A 22.48%, transparent 51.74%)     │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  A_Header (1440×80, fixed top, z:50)                           │  │
│  │  bg: rgba(11,15,18,0.8), px: 144px, py: 12px                  │  │
│  │  ┌──────────┐                              ┌─────────────┐    │  │
│  │  │  Logo    │                              │ 🇻🇳 VN ▼    │    │  │
│  │  │  52×48   │                              │ Language btn │    │  │
│  │  └──────────┘                              └─────────────┘    │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  B_Hero (1440×845, px:144, py:96, relative z:2)                │  │
│  │                                                                │  │
│  │  ┌──────────────────────────────┐                              │  │
│  │  │  B.1_Key Visual              │                              │  │
│  │  │  "ROOT FURTHER" logo image   │                              │  │
│  │  │  451×200px                   │                              │  │
│  │  └──────────────────────────────┘                              │  │
│  │           gap: 80px                                            │  │
│  │  ┌──────────────────────────────┐                              │  │
│  │  │  B.2_Content (480×80)        │                              │  │
│  │  │  "Bắt đầu hành trình..."    │                              │  │
│  │  │  "Đăng nhập để khám phá!"   │                              │  │
│  │  │  font: 20px/40px bold white  │                              │  │
│  │  └──────────────────────────────┘                              │  │
│  │           gap: 24px                                            │  │
│  │  ┌──────────────────────────────┐                              │  │
│  │  │  B.3_Login Button (305×60)   │                              │  │
│  │  │  bg: #FFEA9E, radius: 8px   │                              │  │
│  │  │  "LOGIN With Google" + 🔵    │                              │  │
│  │  │  px:24, py:16               │                              │  │
│  │  └──────────────────────────────┘                              │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  D_Footer (1440×auto, border-top: 1px #2E3940)                 │  │
│  │  px: 90px, py: 40px                                            │  │
│  │          "Bản quyền thuộc về Sun* © 2025" (centered)           │  │
│  └────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### A_Header (Login Variant)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14391` | - |
| width | 1440px (full width) | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| background | rgba(11, 15, 18, 0.8) | `background-color: rgba(11, 15, 18, 0.8)` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| position | fixed, top: 0 | `position: fixed; top: 0; z-index: 50` |

**Children:**
- **Logo** (`I662:14391;186:2166`): 52×48px, SAA logo image, no interaction
- **Language Selector** (`I662:14391;186:1601`): VN flag (24×24) + "VN" text (16px/700) + chevron down (24×24), radius: 4px, padding: 16px

---

### B.1_Key Visual (ROOT FURTHER Logo)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `2939:9548` | - |
| width | 451px | `width: 451px` |
| height | 200px | `height: 200px` |
| content | Background image cover | `background: url('/assets/homepage/root-further-logo.png') center/cover no-repeat` |
| aspect-ratio | 115/51 | - |

---

### B.2_Content (Description Text)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14753` | - |
| width | 480px | `max-width: 480px` |
| font-family | Montserrat | `font-family: var(--font-montserrat)` |
| font-size | 20px | `text-xl` |
| font-weight | 700 | `font-bold` |
| line-height | 40px | `leading-[40px]` |
| letter-spacing | 0.5px | `tracking-[0.5px]` |
| color | #FFFFFF | `text-white` |
| text-align | left | `text-left` |
| padding-left | 16px | `pl-4` |

**Content:**
```
Bắt đầu hành trình của bạn cùng SAA 2025.
Đăng nhập để khám phá!
```

---

### B.3_Login Button

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14426` | - |
| width | 305px | `w-auto` (hug content) |
| height | 60px | `h-[60px]` |
| padding | 16px 24px | `px-6 py-4` |
| background | #FFEA9E | `bg-[#FFEA9E]` |
| border-radius | 8px | `rounded-lg` |
| display | flex | `flex` |
| align-items | center | `items-center` |
| gap | 8px | `gap-2` |
| cursor | pointer | `cursor-pointer` |

**Button Text:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I662:14426;186:1568` | - |
| font-family | Montserrat | `font-family: var(--font-montserrat)` |
| font-size | 22px | `text-[22px]` |
| font-weight | 700 | `font-bold` |
| line-height | 28px | `leading-7` |
| color | #00101A | `text-[#00101A]` |
| text-align | center | `text-center` |
| content | "LOGIN With Google " | - |

**Google Icon:**
| Property | Value |
|----------|-------|
| **Node ID** | `I662:14426;186:1766` |
| size | 24×24px |
| type | Google "G" logo (multicolor SVG) |

**States:**
| State | Changes |
|-------|---------|
| Default | background: #FFEA9E |
| Hover | brightness: 1.05, slight shadow/lift (translateY: -1px, box-shadow) |
| Active | brightness: 0.95 |
| Loading | opacity: 0.7, cursor: not-allowed, text → spinner + "Đang xử lý..." |
| Disabled | opacity: 0.5, cursor: not-allowed |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |

---

### C_Keyvisual (Background)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14388` | - |
| width | 1441px | `width: 100%` |
| height | 1022px | `height: 100%` |
| position | absolute | `absolute inset-0` |
| z-index | 1 | `z-[1]` |
| content | Background artwork image | `background: url('/assets/homepage/hero-bg.png') center/cover no-repeat` |

**Gradient Overlay Left→Right** (`662:14392`):
| Property | Value | CSS |
|----------|-------|-----|
| position | absolute, full size | `absolute inset-0` |
| background | linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%) | Tailwind: custom gradient |

**Gradient Overlay Bottom→Top** (`662:14390`):
| Property | Value | CSS |
|----------|-------|-----|
| position | absolute, covers lower area | `absolute inset-0` |
| background | linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%) | Tailwind: custom gradient |

---

### D_Footer

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `662:14447` | - |
| width | 1440px (full) | `width: 100%` |
| padding | 40px 90px | `px-[90px] py-10` |
| border-top | 1px solid #2E3940 | `border-t border-[#2E3940]` |
| display | flex | `flex` |
| align-items | center | `items-center` |
| justify-content | center | `justify-center` |

**Footer Text:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I662:14447;342:1413` | - |
| font-family | Montserrat Alternates | `font-[family-name:var(--font-montserrat)]` |
| font-size | 16px | `text-base` |
| font-weight | 700 | `font-bold` |
| line-height | 24px | `leading-6` |
| color | #FFFFFF | `text-white` |
| text-align | center | `text-center` |
| content | "Bản quyền thuộc về Sun* © 2025" | - |

---

## Component Hierarchy with Styles

```
Page (bg: #00101A, min-h: 100vh, relative)
├── C_Keyvisual (absolute, inset-0, z-[1], bg-image cover)
├── Gradient Left→Right (absolute, inset-0, z-[2], linear-gradient 90deg)
├── Gradient Bottom→Top (absolute, inset-0, z-[3], linear-gradient 0deg)
│
├── A_Header (fixed, top-0, z-50, h-20, bg: rgba(11,15,18,0.8), px-36)
│   ├── Logo (52×48, image)
│   └── LanguageSelector (flex, items-center, gap-1)
│       ├── FlagIcon (24×24, VN flag SVG)
│       ├── Text "VN" (16px, bold, white)
│       └── ChevronDownIcon (24×24)
│
├── B_Hero (relative, z-[4], flex, flex-col, px-36, py-24, min-h-[calc(100vh-91px)])
│   ├── ContentWrapper (flex, flex-col, gap-20, justify-center, flex-1)
│   │   ├── B.1_KeyVisual (451×200, ROOT FURTHER logo image)
│   │   └── TextAndButton (flex, flex-col, gap-6, pl-4)
│   │       ├── B.2_Content (max-w-480, text-xl, bold, white, leading-[40px])
│   │       └── B.3_LoginButton (h-[60px], px-6, py-4, bg-[#FFEA9E], rounded-lg)
│   │           ├── Text "LOGIN With Google" (22px, bold, #00101A)
│   │           └── GoogleIcon (24×24, multicolor SVG)
│
└── D_Footer (border-t #2E3940, px-[90px], py-10, flex, justify-center)
    └── CopyrightText (16px, bold, white, center)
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
| Header | padding: 12px 16px |
| Hero | padding: 48px 16px |
| Key Visual | width: 280px, height: auto (maintain aspect ratio) |
| Description | font-size: 16px, line-height: 28px, max-width: 100% |
| Login Button | width: 100%, height: 52px, font-size: 18px |
| Footer | padding: 24px 16px |
| Gradient Left | gradient stops adjusted: 0% → 40% solid |

#### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Header | padding: 12px 40px |
| Hero | padding: 64px 40px |
| Key Visual | width: 360px |
| Description | font-size: 18px, line-height: 36px |
| Login Button | width: auto (hug content) |
| Footer | padding: 32px 40px |

#### Desktop (≥ 1024px)

| Component | Changes |
|-----------|---------|
| All | Uses Figma design values as specified above |
| Max content width | 1152px (with 144px padding on 1440px) |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| GoogleIcon | 24×24 | Multicolor (Google brand) | Login button suffix |
| ChevronDownIcon | 24×24 | #FFFFFF | Language selector dropdown indicator |
| VN Flag | 20×15 | Multicolor (Vietnam flag) | Language selector prefix |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Login Button | background brightness, transform | 150ms | ease-in-out | Hover |
| Login Button | opacity | 200ms | ease-in-out | Loading state |
| Language Selector | background-color | 150ms | ease-in-out | Hover |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Page Container | `662:14387` | `min-h-screen bg-[#00101A] relative` | `LoginPage` (Server Component with client LoginButton) |
| Background Image | `662:14389` | `absolute inset-0 z-[1] bg-cover bg-center` | `<Image>` or CSS background |
| Gradient L→R | `662:14392` | `absolute inset-0 z-[2]` + inline gradient style | `<div>` with gradient |
| Gradient B→T | `662:14390` | `absolute inset-0 z-[3]` + inline gradient style | `<div>` with gradient |
| Login Header | `662:14391` | `fixed top-0 z-50 h-20 ...` | `<Header variant="login">` or `<LoginHeader>` |
| Key Visual | `2939:9548` | `w-[451px] h-[200px]` responsive | `<Image>` |
| Description | `662:14753` | `text-xl font-bold leading-[40px] text-white` | `<p>` |
| Login Button | `662:14426` | `h-[60px] px-6 py-4 bg-[#FFEA9E] rounded-lg` | `<GoogleLoginButton>` (Client Component) |
| Google Icon | `I662:14426;186:1766` | `w-6 h-6` | `<GoogleIcon>` (Icon Component) |
| Footer | `662:14447` | `border-t border-[#2E3940] px-[90px] py-10` | `<Footer>` (existing, reuse) |

---

## Notes

- All colors should use project design tokens where they already exist
- The "ROOT FURTHER" logo is an image asset (`/assets/homepage/root-further-logo.png`), NOT text rendered with CSS
- The hero background (`/assets/homepage/hero-bg.png`) is shared with the homepage
- Google icon MUST follow brand guidelines (multicolor "G" logo)
- The header on the login page is a simplified variant — implementation should either accept a `variant` prop or use a separate lightweight component
- Font: Montserrat is loaded via Google Fonts with Vietnamese subset (already configured in layout.tsx)
- The footer on the login page is simpler than the main footer — copyright text only, centered, no logo or nav links
