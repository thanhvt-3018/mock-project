# Design Style: FAB Expanded State

**Frame ID**: `313:9139`
**Frame Name**: `Floating Action Button - phim nổi chức năng 2`
**Extracted At**: 2026-03-24

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-fab-bg | #FFEA9E | 100% | Action button background (gold) |
| --color-fab-text | #00101A | 100% | Action button text (dark) |
| --color-close-bg | #D4271D | 100% | Close button background (red) |
| --color-close-icon | #FFFFFF | 100% | Close button × icon (white) |

### Typography

| Token Name | Font Family | Size | Weight | Line Height |
|------------|-------------|------|--------|-------------|
| --text-fab-label | Montserrat | 16px | 700 | 24px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-fab-stack-gap | 12px | Gap between stacked buttons |
| --spacing-fab-button-padding | 16px 20px | Internal padding of action buttons |
| --spacing-fab-icon-gap | 8px | Gap between icon and text in button |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-action-button | 12px | Action button corners (rounded-xl) |
| --radius-close-button | 9999px | Close button (circle) |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-fab | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Gold glow shadow on action buttons |
| --shadow-close | 0 2px 4px rgba(0,0,0,0.25) | Close button shadow |

---

## Component Style Details

### Action Button ("Thể lệ" / "Viết KUDOS")

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | `I313:9140;214:3799` (Thể lệ), `I313:9140;214:3732` (Viết KUDOS) |
| width | auto (~149px) | `w-auto` |
| height | 64px | `h-16` |
| padding | 16px 20px | `px-5 py-4` |
| background | #FFEA9E | `bg-[#FFEA9E]` |
| border-radius | 12px | `rounded-xl` |
| display | flex, items-center, gap-2 | `flex items-center gap-2` |
| box-shadow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Gold glow |
| font-family | Montserrat | `font-[family-name:var(--font-montserrat)]` |
| font-size | 16px | `text-base` |
| font-weight | 700 | `font-bold` |
| color | #00101A | `text-[#00101A]` |
| cursor | pointer | `cursor-pointer` |

**Icon**: 24×24, left of text (PencilIcon for Viết KUDOS, SAAMiniIcon for Thể lệ)

**States:**
| State | Changes |
|-------|---------|
| Default | As above |
| Hover | brightness-105, slight shadow increase |

---

### Close Button (×)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I313:9140;214:3827` |
| width | 56px | `w-14` |
| height | 56px | `h-14` |
| background | #D4271D | `bg-[#D4271D]` |
| border-radius | 9999px (circle) | `rounded-full` |
| display | flex, items-center, justify-center | `flex items-center justify-center` |
| box-shadow | 0 2px 4px rgba(0,0,0,0.25) | `shadow-md` |
| icon | × (white, 24×24) | CloseIcon `text-white w-6 h-6` |
| cursor | pointer | `cursor-pointer` |

**States:**
| State | Changes |
|-------|---------|
| Default | As above |
| Hover | bg-[#B91C15] (darker red) |

---

## Layout Structure (ASCII)

```
                               Fixed bottom-right (bottom-5 right-5)

  Collapsed (current WidgetButton):
  ┌─────────────────────────┐
  │  ✏️ / ⚡  (pill, gold)   │
  └─────────────────────────┘

  Expanded (on click):
                    ┌──────────────────┐
                    │  ⚡ Thể lệ       │  ← 149×64, gold, rounded-xl
                    └──────────────────┘
                         gap: 12px
                    ┌──────────────────┐
                    │  ✏️ Viết KUDOS    │  ← 149×64, gold, rounded-xl
                    └──────────────────┘
                         gap: 12px
                           ┌──┐
                           │ ×│  ← 56×56, red circle
                           └──┘
```

**Position**: All items are right-aligned (items-end), stacked from bottom. Close button is at the very bottom (same position as the original WidgetButton).

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Action buttons | opacity + translateY | 200ms | ease-out | Expand |
| Action buttons | opacity + translateY | 150ms | ease-in | Collapse |
| Close button | rotate (0→45deg or fade) | 150ms | ease | Toggle |

---

## Responsive Specifications

No changes needed — FAB remains fixed bottom-right on all screen sizes. Button text is always visible (not hidden on mobile unlike the collapsed state).

---

## Implementation Mapping

| Design Element | Tailwind / CSS | React Component |
|----------------|---------------|-----------------|
| Container | `fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3` | `WidgetButton` (modified) |
| "Thể lệ" button | `h-16 px-5 py-4 bg-[#FFEA9E] rounded-xl flex items-center gap-2 text-base font-bold text-[#00101A] shadow-[...]` | Inline in WidgetButton |
| "Viết KUDOS" button | Same styling as "Thể lệ" | Inline in WidgetButton |
| Close button | `w-14 h-14 bg-[#D4271D] rounded-full flex items-center justify-center shadow-md` | Inline in WidgetButton |
| Collapsed state | Existing WidgetButton pill | Already implemented |

---

## Notes

- The collapsed WidgetButton (frame 313:9137) is already implemented — this adds toggle behavior
- "Viết KUDOS" should trigger the same WriteKudoModal that's opened from KudosInputBar
- "Thể lệ" links to frame 3204:6051 — for now, navigate to `/awards-information` or open a modal (TBD)
- The close button replaces the collapsed pill in the same position
- Action buttons stack upward from the close button position
