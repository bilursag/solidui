# SolidUI Marketing: design notes

How the marketing sections (Hero, Section, Feature, Bento, LogoCloud, Stats,
Steps, Testimonial, PricingCard, CtaBanner, Footer, device frames) get a look of
their own on top of the SolidUI core, and why.

## The problem

The core's identity is right for apps: soft surfaces, pill controls, rounded
type (Open Runde, Montserrat at 700–800), diffuse shadows and spring motion. On
a landing page the same choices read informal: 68 px extra-bold headlines,
24–40 px radii, a shadow on every card, gradient fills on every highlight and
everything inside a card.

Marketing pages need the opposite set of cues: precise type, restraint,
hairlines, room, and the product as the picture.

## The principle: one theme engine, two visual languages

Marketing does **not** get a second theme engine or copies of core components.
Both layers share the `--sui-*` variables, the brand derivation (`createTheme`),
the WCAG checks, light and dark, and the composition conventions (`asChild`,
`data-slot`, `cn`).

What differs is expressed in two plain-CSS layers in `no-fonts.css`:

1. **Marketing tokens**, used by the marketing components themselves:
   `font-marketing`, `text-mk-*`, `rounded-mk-*`, `shadow-mk-*`, `border-mk-line`,
   `bg-mk-subtle`, `ease-mk`, `animate-mk-rise`.
2. **The `.sui-marketing` scope**, set by every marketing component on its root.
   It remaps the variables that the core components read (font families, radii,
   the control radius and weight, the soft and raised shadows, press motion and
   button heights). A `Button`, `Badge`, `Input` or `Accordion` inside a Hero
   therefore takes the marketing look; the same component elsewhere is
   untouched. Consumers add the class to their own wrapper (`<Navbar
   className="sui-marketing">`) to bring other components in.

This is the simplest mechanism the architecture already supports: the colors
were already variables resolved at the element, so the same was done for radii.

### The way back: `.sui-core`

A picture of a product often sits in the Marketing scope (a `BrowserFrame` or a
`PhoneFrame` in a `Hero`) but should show the product as it is: the core look.
`sui-core` on the product's root undoes the scope for everything inside it:
rounded type, pill controls, the large radii, the soft shadows, the spring and
the core button sizes come back. A `.sui-marketing` further down turns
Marketing on again.

The values are not repeated in CSS. `:root` keeps a copy of each variable the
Marketing scope changes (`--sui-core-radius-card: var(--sui-radius-card)`, …),
computed there, so it follows the theme, the scheme on `<html>` and the desktop
media query, and it inherits untouched below the Marketing scope. `.sui-core`
reads them back. The SolidUI homepage uses it for its product demo.

```tsx
<BrowserFrame url="acme.app">
  <div className="sui-core">{/* the app, in the core look */}</div>
</BrowserFrame>
```

### What changed in the core to make the scope possible

Nothing visible. Three indirections, all with the old values as defaults:

| Change | Default | In `.sui-marketing` |
|---|---|---|
| Radii are variables: `--radius-x: var(--sui-radius-x)` (tokens `css.ts`) | same px values | item 6, check 4, row 8, card 12, sheet 16, panel 16 |
| New radius token `control` (`rounded-control`), used by Button's `pill` shape and Badge | 9999 px | 8 px |
| Button weight reads `font-(--sui-weight-control)` | 600 | 500 |

`pill` is unchanged and still used by switches, sliders, progress bars and
avatars, which must stay round.

## Tokens

### Type (Geist)

Geist (OFL 1.1) is self-hosted through `@fontsource-variable/geist`, imported by
`styles.css` like Montserrat. `@font-face` only downloads a file when text uses
it, so pages without marketing sections pay nothing. `no-fonts.css` users get
the fallback stack (Inter, then the system UI font). Override the family with
`--sui-font-marketing`.

Headings scale with the width of their section, not the window: Section, Hero
and CtaBanner are size containers and the sizes use `cqi`. A hero in a 900 px
docs column is sized for 900 px. Without a container, `cqi` falls back to the viewport.

| Token | Size (min → max) | Line height | Tracking | Weight |
|---|---|---|---|---|
| `text-mk-display` | 40 → 64 px | 1.04 | −0.045em | 600 |
| `text-mk-h1` (HeroTitle) | 36 → 56 px | 1.06 | −0.04em | 600 |
| `text-mk-h2` (SectionTitle) | 28 → 40 px | 1.12 | −0.035em | 580 |
| `text-mk-h3` | 22 → 28 px | 1.25 | −0.025em | 560 |
| `text-mk-title` (card titles) | 18 px | 1.35 | −0.02em | 560 |
| `text-mk-lead` | 17 → 19 px | 1.55 | −0.01em | 400 |
| `text-mk-body` | 16 px, 15 px from 1024 px | 1.6 | 0 | 400 |
| `text-mk-small` | 14 px | 1.5 | 0 | — |
| `text-mk-eyebrow` | 13 px | 1.4 | 0.01em | 500 |

Headings use `text-wrap: balance`; leads and descriptions use `pretty` and are
capped at 576–640 px. No 800/900 weights.

### Shape

| Token | Value | Used by |
|---|---|---|
| `rounded-mk-sm` | 6 px | tags, small controls, links' focus |
| `rounded-mk-md` | 8 px | buttons (via the scope), inputs, feature icons |
| `rounded-mk-lg` | 12 px | browser frames, small cards |
| `rounded-mk-xl` | 16 px | bento, pricing, testimonials, CTA, visuals |

`rounded-full` stays for avatars, dots and the compact Announcement. PhoneFrame
keeps device-true corners (see Device frames).

### Surfaces

| Token | Value |
|---|---|
| `border-mk-line` | ink at 9 % (≈ black 8 % in light, white 9 % in dark) |
| `border-mk-line-strong` | ink at 15 % |
| `bg-mk-subtle` | ink at 3 % |
| `shadow-mk-xs` | `0 1px 2px` at 4 % |
| `shadow-mk-sm` | `0 1px 3px` at 4 % + `0 1px 1px` at 2 % |
| `shadow-mk-lg` | a long, soft drop for a product picture that floats |

The hairline colors are mixed from `--sui-ink`, so they follow the scheme and
nested `.dark` sections without extra rules. Inside the scope, `shadow-soft`
and `shadow-raised` become a hairline ring with a whisper of shadow.

### Motion

`ease-mk` is `cubic-bezier(0.22, 1, 0.36, 1)`: fast start, long landing, no
overshoot. Hovers use the core's 150 ms token, content rises in over ~480 ms
(`animate-mk-rise`). Durations come from the core tokens, which drop to 0 under
`prefers-reduced-motion`; the rise animation also has `motion-reduce:animate-none`.
In the scope, the press spring becomes the same out-expo curve with a 0.985 press.

### Layout

Container: 1280 px, 20 / 32 / 40 px side padding. Section spacing: sm 48–80,
md 64–112, lg 80–128 px. Grid gaps 16–40 px, all multiples of 4.

## Before and after

| | Before | After |
|---|---|---|
| Hero title | Montserrat 68 px / 800 / 1.02 | Geist 56 px (64 display) / 600 / 1.06 / −0.04em |
| Section title | Montserrat 44 px / 700 | Geist 40 px / 580 / −0.035em |
| Body in sections | Open Runde 15–18 px / 500 | Geist 15–16 px / 400 / 1.6 |
| Button in a hero | pill (9999 px), 600 | 8 px, 500, 44 px tall (48 on touch) |
| Cards (bento, pricing, testimonial) | 24 px, soft shadow | 16 px, 1 px hairline, no shadow |
| CTA banner | 40 px, gradient, dot pattern and blur glow | 16 px, flat brand color, faint grid |
| Browser frame | 32 px outer + 40 px inner panel, overlay shadow | 12 px, slim toolbar, hairline, soft long shadow |
| Feature icon | 40 px tinted square | 32 px hairline square, 16 px icon |
| Steps | raised circles with numbered badges, centered | hairline with a brand segment, 01/02/03, left-aligned |
| Stats | gradient numbers, extra-bold | ink numbers, 560, tabular figures (gradient opt-in) |
| Pricing featured | taller, ring-2, blur glow | same height, ring-1, brand-tinted dark surface |
| Brand surfaces | blue→violet gradient | flat brand color; GradientText stays optional |

## Components

Public APIs are unchanged. The only default that changed is `Stat`'s `gradient`,
now `false` (plain ink reads more precise; pass `gradient` for one highlight).

- **Hero**: balanced title, lead capped at 576 px, actions 32 px below. The
  backdrop is a hairline pattern masked to the top with a 7 % brand light.
  Content and visual rise in, staggered by 90 ms.
- **Section / SectionHeader**: panel tone gets hairlines top and bottom; brand
  tone is flat. Eyebrow loses its gradient dot. Header width 736 px.
- **Feature / Split**: small hairline icon squares, 18 px titles, wider gaps.
- **Bento**: hairline cards, the visual on a quiet stage with a divider, no
  shadows inside; brand card is flat.
- **LogoCloud**: monochrome wordmarks at 28 px, title in `ink-2` (the old `ink-3`
  title was below AA).
- **Stats**: panel = bordered table of numbers split by 1 px gaps; plain = each
  number under a hairline.
- **Testimonial**: quote first in ink, author in `mk-small`; featured is flat
  brand with a 20–24 px quote, no decorative quotation mark.
- **Pricing**: equal heights, description reserves two lines so prices align,
  features under a hairline, not-included items in `ink-2`.
- **CtaBanner**: 16 px, flat; a faint grid on the right of brand and dark tones.
- **Footer**: canvas with a hairline on top, 13 px column titles at 500, 14 px links.
- **Device frames**: see below.

## Device frames

The frames are drawn with CSS and inline SVG only: no images and no
dependency. Proportions come from the published dimensions of a 6.1" phone
(70.6 × 146.6 mm, 393 × 852 pt screen) and from Safari's compact toolbar. Magic
UI's iPhone and Safari components and devices.css (both MIT) served as visual
references; no code was taken from them.

**PhoneFrame.** The width alone sets the size (`size` sm 192, md 224, lg 256 px,
or any width through `className`; never a height) and an in-flow spacer of
206 % of the width sets the height. The frame's height is `fit-content`, so,
unlike `aspect-ratio`, a taller sibling in a flex row cannot stretch it: the
phone keeps its shape whatever the screen shows, wherever it sits and at any
viewport. The
frame is its own size container and every part is placed in `cqw` (percent of
its width), so radii, bezel, island, camera and buttons scale together:

| Part | Geometry (% of width) |
|---|---|
| Body | 1 : 2.06, corner 17.3, titanium band 0.9 with a lit edge |
| Screen | inset 4.57 on every side → 9 : 19.5, corner 12.7 (concentric with the body) |
| Dynamic Island | 29.1 × 8.55, 2.54 below the screen's edge, camera lens at its right end |
| Home indicator | 31 × 1.2, 1.85 above the screen's edge; `mix-blend-difference`, so dark on light screens and light on dark |
| Buttons | action, volume up and down on the left, side button on the right; they stick out 0.7 |
| Safe areas | top 13.64 (59 pt), bottom 7.86 (34 pt) |

The screen is a flex column of fixed height that clips its content; an `<img>`
fills it from the top. As on iOS, the screen runs under the island and the
indicator: it sets `--sui-phone-safe-top` and `--sui-phone-safe-bottom`,
registered with `@property` as lengths so they resolve against the phone once,
and live screens pad with them.

Before → after: the hero phone measured 192 × 379 px (1 : 1.97, height from
content) and the lg phones 256 × 434 (1 : 1.69). Now 192 × 395.5 and
256 × 527.4, all 1 : 2.06 with a 9 : 19.5 screen.

**BrowserFrame.** A 40 px toolbar after Safari: neutral window controls; the
address field centered (up to 384 px) with the lock and, from 448 px of frame
width, the reload button; from 576 px, the sidebar, back and forward buttons on
the left and share, new tab and tab overview on the right. The frame is a named
size container (`@container/browser`), so the toolbar follows the frame, not
the window.

## Accessibility

- All text pairs keep WCAG AA in light and dark for the three brands the docs
  test (blue, SolidUI ink, violet). Text on brand surfaces uses full `on-brand`
  (the checked pair): translucent on-brand dropped to 3.99:1 on the dark blue.
- Secondary text moved from `ink-3` (3:1, icons only) to `ink-2` (4.5:1) in
  LogoCloud, Stats, Pricing notes and the Footer.
- Focus rings are the core's `focus-ring` (2 px, the brand's ink color).
- Motion respects `prefers-reduced-motion`.

## Docs

- **Overview** (`/docs/marketing`): the Encore landing as the lead card and a
  gallery of the twelve blocks as live thumbnails.
- **Previews in iframes** (`BlockPreview`): each block renders alone at
  `/examples/blocks/<id>` at a real viewport width (desktop 1280, tablet 768,
  mobile 390), scaled to the column, so breakpoints and fluid type behave as on
  a real page. The toolbar switches Preview/Code, viewport, light/dark and
  brand (by `postMessage`, without reloading) and opens the block in a new tab.
- Pages lead with the preview; the import, props and composition follow under
  "API reference". Search now indexes the marketing pages too.

## Future work

- Real, licensed photography for the Encore example (the stage art is a
  generated SVG stand-in).
- A `Navbar` marketing variant (today: `className="sui-marketing"` plus a hairline).
- A pricing comparison table and a FAQ block.
- Expose `--sui-font-marketing` through `createTheme({ fonts })` and the CLI.
- Static generation for `/examples/blocks/*` (today they render on demand because
  of the scheme and brand query).
- The core Card's `brand` variant uses `on-brand/80` for descriptions, which can
  fall below AA on some dark brands; outside the scope of this work.
