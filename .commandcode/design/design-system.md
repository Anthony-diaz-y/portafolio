# Design System — Anthony Díaz Portfolio

**Register:** Brand (personal portfolio + case studies).

Source of truth: `src/styles/globals.css` (`:root`, `.dark`, component rules) and the Tailwind mappings in `@theme inline`. Every token below is a real CSS custom property consumed by the UI.

## Color system

| Token | Light | Dark | Role |
|---|---|---|---|
| `--background` | `oklch(0.98 0.015 91)` | `oklch(0.19 0.025 160)` | Page canvas |
| `--foreground` | `oklch(0.24 0.035 160)` | `oklch(0.94 0.018 91)` | Primary text |
| `--card` | `oklch(0.995 0.008 91)` | `oklch(0.23 0.03 160)` | Card / surface |
| `--card-foreground` | `oklch(0.24 0.035 160)` | `oklch(0.94 0.018 91)` | Text on surface |
| `--primary` | `oklch(0.42 0.09 157)` | `oklch(0.72 0.11 151)` | Brand green, primary actions |
| `--primary-foreground` | `oklch(0.98 0.01 91)` | `oklch(0.19 0.025 160)` | Text on primary |
| `--secondary` | `oklch(0.93 0.025 91)` | `oklch(0.28 0.028 160)` | Secondary surface |
| `--secondary-foreground` | `oklch(0.3 0.045 160)` | `oklch(0.92 0.018 91)` | Text on secondary |
| `--muted` | `oklch(0.95 0.018 91)` | `oklch(0.27 0.028 160)` | Quiet fills |
| `--muted-foreground` | `oklch(0.51 0.025 155)` | `oklch(0.72 0.025 145)` | Secondary text |
| `--accent` | `oklch(0.79 0.12 65)` | `oklch(0.76 0.13 68)` | Warm signal: stickers, live flag, scarf |
| `--accent-foreground` | `oklch(0.24 0.035 160)` | `oklch(0.2 0.025 160)` | Text on accent |
| `--destructive` | `oklch(0.58 0.22 27)` | `oklch(0.68 0.18 25)` | Errors |
| `--border` | `oklch(0.88 0.025 91)` | `oklch(1 0 0 / 12%)` | Borders |
| `--input` | `oklch(0.88 0.025 91)` | `oklch(1 0 0 / 16%)` | Field borders |
| `--ring` | `oklch(0.56 0.1 157)` | `oklch(0.68 0.1 151)` | Focus ring |

Commitment level: **Conversation** — green narrates, warm accent stays under 10% and marks live/demo states.

Mascot palette (local tokens on `.raccoon-mascot`, consumed by `raccoon-mascot.tsx`):

| Token | Value | Role |
|---|---|---|
| `--raccoon-fur` | `oklch(0.62 0.012 250)` | Fur |
| `--raccoon-fur-dark` | `oklch(0.44 0.015 255)` | Ears, tail rings, paw outline |
| `--raccoon-mask` | `oklch(0.27 0.02 255)` | Eye mask, nose, mouth |
| `--raccoon-cream` | `oklch(0.94 0.02 91)` | Muzzle, cheeks, eyes, paws |
| `--raccoon-screen` | `oklch(0.24 0.025 255)` | Monitor / laptop frame |
| `--raccoon-screen-inner` | `oklch(0.18 0.02 255)` | Screen surface |
| `--raccoon-code` | `oklch(0.78 0.1 155)` | Code lines |
| `--raccoon-code-warm` | `oklch(0.8 0.12 68)` | Accent code line |
| `--raccoon-key` | `oklch(0.9 0.02 91)` | Keyboard keys |
| `--raccoon-muted` | `color-mix(in oklch, var(--foreground), transparent 82%)` | Steam, paper lines |

The scarf uses `--accent`, tying the mascot to the brand signal.

Mascot poses (one scene per page function):

| Pose | Where | Action |
|---|---|---|
| `typing` | Home hero | Raccoon at a monitor, paws on the keyboard, blinking cursor |
| `waving` | Projects section heading | Greeting the visitor |
| `thinking` | Experience section heading | Paw at the chin, animated thought bubble |
| `talking` | About hero | Two raccoons facing each other with a speech bubble |
| `writing` | Contact note | Pen over a sheet of paper |

## Typography

- **Sans / display:** `--font-geist-sans` (Next `Geist`), exposed as `--font-sans`.
- **Mono:** `--font-geist-mono` (Next `Geist_Mono`), exposed as `--font-mono`.
- Display sizes are `clamp()` values in component CSS (for example `.projects-hero h1` `clamp(2.4rem, 5.7vw, 4.5rem)`). They are **not yet tokenized** as a type scale.
- Body: `0.72rem` to `1.08rem`; long copy stays at `46ch`–`76ch`.
- Light-on-dark gets extra line-height and a slightly heavier weight in the hero.
- Headings use tight tracking (`-0.04em` to `-0.1em`); mono is reserved for counters, flags, and technical labels.

## Spacing

- Base unit: `1rem`. Section rhythm comes from `clamp()` and explicit rem steps.
- New layout tokens (real, consumed):
  - `--projects-grid-gap: 1.1rem`
  - `--projects-featured-columns: minmax(0, 1.15fr) minmax(0, 0.85fr)`
- Home hero composition: centered grid `minmax(0, 560px) minmax(0, 760px)` with `gap: clamp(2rem, 4vw, 4rem)`; the typing mascot is `min(100%, 620px)`. Measured text-to-art gap: 134px at 1920, 123px at 1440, 41px at 1024 (previously ~750px at 1920).
- Remaining spacing values are raw rem/px literals in component rules — **not yet tokenized**.

## Component tokens

| Token | Value | Used by |
|---|---|---|
| `--radius` | `0.75rem` | Base radius mapping |
| `--project-card-radius` | `18px` | `.project-card` |
| `--project-action-radius` | `99px` | Project demo button |
| `--project-flag-radius` | `4px` | Live sticker |

Projects composition:
- `≥1024px`: 12-column grid; regular cards `span 6`; a card with a public demo (`:has(.project-card__demo)`) spans `1 / -1` and switches to `--projects-featured-columns`.
- `<1024px`: the existing 2-column / single-column project grid applies.
- Detail access uses a stretched title link; demo links sit above that overlay with `z-index: 2` (no nested anchors).
- Contact: `0.92fr / 1.08fr` two-panel grid. Both panels share height; the aside pins its writing mascot + LinkedIn link to the bottom, and name/email share a two-column row that stacks below `600px`.

## Button system

From `src/shared/ui/button.tsx` (`cva`):

- `default` — `bg-primary text-primary-foreground`
- `outline` — border + background, hover `muted`
- `secondary`, `ghost`, `destructive`, `link`
- Sizes: `xs`, `sm`, `default`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`
- Project demo action: primary, `min-height: 34px` (46px when featured), pill radius via `--project-action-radius`.

## Motion

- Mascot (only under `prefers-reduced-motion: no-preference`):
  - Shared: idle bob `4.4s`, tail sway `3.6s`, left ear `6.2s`, right ear `7.1s`, blink `6s` (second raccoon blink delayed `2.4s`).
  - `typing`: paws `480ms` alternating (right delayed `240ms`), keys `480ms` (second key delayed `240ms`), cursor `1.1s` steps.
  - `waving`: arm `2.1s`.
  - `thinking`: thought dots `1.6s` staggered (`180ms` / `360ms`), arm `3.6s`.
  - `talking`: left arm wave plus speech dots; mirrored listener with delayed blink.
  - `writing`: pen `900ms`.
  - Reduced motion: 0 running animations, verified on home, experience, about, and contact.
- Card hover: `220ms` lift; alternating `±0.35deg` tilt on the projects page.
- Demo arrow: `180ms` transform.
- Only `transform` and `opacity` animate.

## Anti-references

- No purple/blue gradient family, no glassmorphism panels, no neon glow.
- No uniform icon-heading-tile grid, no nested cards.
- No blanket scroll reveals, bounce/elastic easing, or motion that runs without a stated purpose.
- No emoji in UI copy, no exclamation points, no filler marketing language.
- Existing WARNs outside this pass: `backdrop-filter` on `.site-header`, the theatrical shadow on `.project-detail__shot`, and pill radii across 26 legacy selectors. They predate this system pass and are documented for a later cleanup.
