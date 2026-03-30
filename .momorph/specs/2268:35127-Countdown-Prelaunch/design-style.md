# Design Style: Countdown Prelaunch Page

**Frame ID**: `2268:35127`
**Frame Name**: `Countdown - Prelaunch page`
**Extracted At**: 2026-03-24

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-page-bg | #00101A | 100% | Page background (under key visual) |
| --color-digit-bg | #C4C4C4 | 30% | LED digit card background (translucent gray) |
| --color-digit-border | #998C5F | 50% | LED digit card border (subtle gold) |
| --color-digit-text | #FFFFFF | 100% | LED digit numbers |
| --color-heading-text | #FFFFFF | 100% | "Sự kiện sẽ bắt đầu sau" heading |
| --color-label-text | #FFFFFF | 100% | DAYS, HOURS, MINUTES labels |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing | Style |
|------------|-------------|------|--------|-------------|----------------|-------|
| --text-heading | Montserrat | 28px | 700 | 36px | 0 | italic |
| --text-digit | Digital-7 / LED font | 96px | 400 | 1 | 2px | normal |
| --text-label | Montserrat | 20px | 700 | 28px | 2px | normal |

**Note**: The digits use a **7-segment LED display font** (e.g., "Digital-7", "DSEG7", or similar). If unavailable, use Montserrat with `font-variant-numeric: tabular-nums` as fallback.

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-heading-to-timer | 32px | Gap between heading and digit row |
| --spacing-digit-gap | 8px | Gap between two digit cards in a unit |
| --spacing-unit-gap | 40px | Gap between DAYS, HOURS, MINUTES groups |
| --spacing-digits-to-label | 12px | Gap between digit cards and unit label |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-digit-card | 12px | LED digit card corners (rounded-xl) |
| --border-digit-card | 1px solid rgba(153,140,95,0.5) | Subtle gold border |

---

## Component Style Details

### Page Container

| Property | Value | CSS |
|----------|-------|-----|
| width | 100vw | `w-screen` |
| height | 100vh | `h-screen` |
| background-color | #00101A | `bg-[#00101A]` |
| background-image | hero-bg.png (key visual) | `background-image: url(...)` |
| background-size | cover | `bg-cover` |
| background-position | center | `bg-center` |
| display | flex | `flex` |
| align-items | center | `items-center` |
| justify-content | center | `justify-center` |
| flex-direction | column | `flex-col` |
| overflow | hidden | `overflow-hidden` |

---

### Heading "Sự kiện sẽ bắt đầu sau"

| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-[family-name:var(--font-montserrat)]` |
| font-size | 28px | `text-[28px]` |
| font-weight | 700 | `font-bold` |
| font-style | italic | `italic` |
| line-height | 36px | `leading-9` |
| color | white | `text-white` |
| text-align | center | `text-center` |
| margin-bottom | 32px | `mb-8` |

---

### Countdown Timer Row

| Property | Value | CSS |
|----------|-------|-----|
| display | flex | `flex` |
| align-items | flex-start | `items-start` |
| gap | 40px | `gap-10` |
| justify-content | center | `justify-center` |

---

### Countdown Unit (DAYS / HOURS / MINUTES)

| Property | Value | CSS |
|----------|-------|-----|
| display | flex column | `flex flex-col items-center` |
| gap (digits to label) | 12px | `gap-3` |

**Node IDs**: `2268:35139` (Days), `2268:35144` (Hours), `2268:35149` (Minutes)

---

### LED Digit Card (single digit)

| Property | Value | CSS |
|----------|-------|-----|
| width | 80px | `w-20` |
| height | 120px | `h-[120px]` |
| background | rgba(196, 196, 196, 0.3) | `bg-[rgba(196,196,196,0.3)]` |
| border | 1px solid rgba(153, 140, 95, 0.5) | `border border-[rgba(153,140,95,0.5)]` |
| border-radius | 12px | `rounded-xl` |
| display | flex | `flex items-center justify-center` |
| font-family | Digital-7 or fallback | Custom font or Montserrat tabular |
| font-size | 96px | `text-[96px]` |
| color | white | `text-white` |
| text-shadow | subtle glow | `text-shadow: 0 0 10px rgba(255,255,255,0.3)` |

**Digit Pair**: Two cards side by side with 8px gap (`flex gap-2`)

---

### Unit Label (DAYS / HOURS / MINUTES)

| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-[family-name:var(--font-montserrat)]` |
| font-size | 20px | `text-xl` |
| font-weight | 700 | `font-bold` |
| letter-spacing | 2px | `tracking-[2px]` |
| color | white | `text-white` |
| text-transform | uppercase | `uppercase` |
| text-align | center | `text-center` |

---

## Layout Structure (ASCII)

```
┌─────────────────────────────────────────────────────────────────┐
│  Page (100vw × 100vh, bg: hero-bg.png, flex center)             │
│                                                                  │
│              "Sự kiện sẽ bắt đầu sau"                           │
│              (28px/700 italic white, mb-8)                       │
│                                                                  │
│    ┌─── DAYS ───┐   ┌── HOURS ──┐   ┌─ MINUTES ─┐             │
│    │ ┌──┐ ┌──┐  │   │ ┌──┐ ┌──┐│   │ ┌──┐ ┌──┐ │             │
│    │ │00│ │00│  │   │ │00│ │55││   │ │22│ │00│ │             │
│    │ └──┘ └──┘  │   │ └──┘ └──┘│   │ └──┘ └──┘ │             │
│    │   DAYS     │   │  HOURS   │   │  MINUTES  │             │
│    └────────────┘   └──────────┘   └───────────┘             │
│                                                                  │
│    (each digit card: 80×120px, rounded-xl, translucent gray)    │
│    (digit pair gap: 8px, unit gap: 40px)                        │
│    (labels: 20px/700 white uppercase, tracking 2px)             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Responsive Specifications

### Mobile (< 768px)

| Component | Changes |
|-----------|---------|
| Heading | font-size: 20px |
| Digit card | w-14 h-20 (56×80px), font-size: 56px |
| Unit gap | gap-6 (24px) |
| Digit gap | gap-1 (4px) |
| Label | font-size: 14px |

### Tablet (768px - 1023px)

| Component | Changes |
|-----------|---------|
| Digit card | w-16 h-24 (64×96px), font-size: 72px |
| Unit gap | gap-8 (32px) |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Digit change | transform (flip) | 300ms | ease-in-out | Every tick (optional) |
| Page entry | opacity | 500ms | ease-out | Page load |

**Note**: The LED digit flip animation is optional (P3). The minimum is a simple number swap every tick.

---

## Implementation Mapping

| Design Element | Tailwind / CSS | React Component |
|----------------|---------------|-----------------|
| Page container | `h-screen w-screen flex items-center justify-center flex-col bg-[#00101A]` | `CountdownPage` (page.tsx) |
| Background | `absolute inset-0 z-0` + Image fill | Inline in page |
| Heading | `text-[28px] font-bold italic text-white text-center mb-8 z-10` | Inline `<p>` |
| Timer row | `flex items-start gap-10 z-10` | `CountdownTimer` component |
| Countdown unit | `flex flex-col items-center gap-3` | `CountdownUnit` (or inline) |
| Digit card | `w-20 h-[120px] rounded-xl flex items-center justify-center text-[96px] text-white` | `DigitCard` (or inline) |
| Unit label | `text-xl font-bold uppercase tracking-[2px] text-white` | Inline `<span>` |

---

## Notes

- No header or footer — this is a standalone full-screen page
- The key visual background (`hero-bg.png`) is the same asset used on the homepage and login page
- The LED digit font gives a retro/digital clock aesthetic. If a web font like "Digital-7" is not available, using Montserrat with `font-variant-numeric: tabular-nums` provides a clean fallback
- The page should be accessible at `/countdown` or conditionally shown on `/` before the event
- The existing `useCountdown` hook in the project may be reusable — check compatibility
- No interactivity beyond the auto-updating timer — no buttons, no navigation
