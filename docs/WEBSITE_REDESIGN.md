# Website redesign (M1)

Working notes for the public site, `apps/docs`. Read this first in a new
session. Roadmap: `docs/ROADMAP.md`. Marketing system: `packages/react/MARKETING_DESIGN.md`.

## Status

| Stage | Status |
|---|---|
| M1.1 Visual Foundations | Done, visually reviewed |
| M1.2 Hero and Product Presentation | Done, visually reviewed |
| M1.3 Interactive Component Showcase | Done, visually reviewed |
| M1.4 Theme Builder Preview | Done, visually reviewed |
| M1.5 Platform and Developer Experience | Done, visually reviewed |
| M1.6 Quality Assurance and Refinement | Done, reviewed |
| M1.6.1 Final polish and Hero performance | Done, reviewed and approved |
| M1.7 Documentation Redesign | Sidebar refinement done and visually reviewed; M1.7.1 and M1.7.1.1 merged (PR #51) and in production; M1.7.2 (form components) reviewed and approved, pending integration; next: M1.7.2.1 |

**The homepage is complete (M1.1–M1.6.1), merged and in production.**

PR #49 (Marketing) merged as 838f3af; `feat/website-redesign` was moved onto
`main` with `git rebase --onto origin/main a30fc83` and merged as PR #50
(cffcaa6). The documentation redesign continues in
`docs/DOCUMENTATION_REDESIGN.md`.

## Objectives

A visitor understands in a few seconds what SolidUI is (one design system),
where it runs (React and React Native), why it helps (accessible, consistent,
themed from one color) and how to start (Get started, the install command). The
page itself demonstrates the library: the site wears the Marketing look and the
product demo is made of core components.

## Reference principles

Framer (editorial type, room), Stripe (commercial hierarchy, product shown at
work), Resend (developer voice, restraint), Vercel (monochrome precision,
navigation), Radix (component credibility), Linear (refined surfaces, detail).
Studied for principles only; nothing is reproduced.

## Visual decisions

- Monochrome site: SolidUI's own graphite brand on neutral canvas; color comes
  from the product demo, which the visitor can re-brand.
- Marketing scope for the site chrome (Geist, 8 px controls, hairlines); the
  demo keeps the core look through `.sui-core`, so the visitor sees what the
  components actually look like.
- Hero: centered, compact announcement (the real current version, read from
  `package.json`), two-line title, one-sentence lead, actions and the install
  command on one row from 1024 px, then the demo. The text is there from the
  first paint (no entrance, M1.6.1); only the demo rises in.
- Backdrop: the Marketing grid pattern, masked, with a faint neutral light.
- No fake logos, testimonials or numbers about SolidUI. The demo shop "Halden"
  is fictional and its data is mock.

### Measured type (Geist)

| Element | Desktop | 390 px |
|---|---|---|
| Hero H1 | 64 px / 600 / −0.045em / 1.04 | 38 px, two lines |
| Lead | 19 px | 17 px |
| Navigation | 14 px / 500 | (drawer) |
| Buttons | 15 px / 500, 44 px tall, 8 px radius | 48 px tall, full width |

H1 size: `clamp(2.375rem, 1.375rem + 4.2cqi, 4rem)`, against the Hero's width.

### Layout

Container 1280 px, side padding 20 / 32 / 40 px; navbar 64 px with a hairline.
At 1280 × 720 the first screen shows the title, both actions, the install
command and the dashboard down to its KPI cards: on short desktop screens
(`lg-short`: ≥ 1024 px wide, ≤ 800 px tall) the Hero has 48 px less space above
the demo (M1.6).

## Components

Reused from the library: `Navbar`, `NavbarBrand`, `NavbarLinks`, `NavbarMenu`,
`NavItem`, `Hero`, `HeroContent`, `HeroTitle`, `HeroDescription`,
`HeroActions`, `HeroVisual`, `Announcement`, `BrowserFrame`, `PhoneFrame`,
`Button`, `Card`, `Badge`, `Avatar`, `Input`, `SegmentedControl`,
`DropdownMenu`, `Table`, `Switch`, `toast`. From the docs app: `DocsSearch`
(⌘K), `ThemeSwitch`, `Logo`, `Themed` and `useScheme` (theme scoping), `useCopy`,
`DemoStatusBar`. Theme from `createTheme` / `defaultTheme`; no duplicate logic.

New, in `apps/docs/src/components/`:

| File | What |
|---|---|
| `home/home-hero.tsx` | The hero (server component) |
| `home/product-demo.tsx` | Demo state, brand picker, frames and layout (client) |
| `home/demo-dashboard.tsx` | Halden's admin: overview, orders, customers |
| `home/demo-mobile.tsx` | Halden's phone app |
| `home/demo-data.ts` | Mock orders and periods |
| `home/demo-brand.tsx` | The demos' brand: `DemoBrandProvider`, `useDemoBrand`, `BrandPicker` (M1.3) |
| `home/component-showcase.tsx` | The showcase section: header, brand picker, CTA (server component, M1.3) |
| `home/showcase-grid.tsx` | Tiles, layout, theme scope and overlay portal (client, M1.3) |
| `home/showcase-examples.tsx` | The six example compositions (client, M1.3) |
| `home/theme-preview.tsx` | The theming section (server component, M1.4) |
| `home/theme-preview-controls.tsx` | Presets, hex field with native picker and reset, theme builder link (client, M1.4) |
| `home/theme-preview-example.tsx` | The project example in light and dark, shared state, the section's frame (client, M1.4) |
| `home/theme-palette.tsx` | Generated tokens with copy, contrast summary (client, M1.4) |
| `lib/theme-url.ts` | Hex normalizing and the theme builder URL, shared with `/theme` (M1.4) |
| `home/platform-experience.tsx` | The cross-platform section; highlights and aligns the code (server component, M1.5) |
| `home/platform-examples.ts` | The three examples, React and React Native sources (M1.5) |
| `home/code-lines.tsx` | Server-only TSX highlighter, line alignment, numbered code (M1.5) |
| `home/platform-code.tsx` | Example tabs, platform switch, copy, what stays and what changes (client, M1.5) |
| `home/developer-features.tsx` | Six capabilities, editorial list (server component, M1.5) |
| `home/final-cta.tsx` | Closing call to action (server component, M1.5) |
| `home/final-cta-install.tsx` | React / React Native install command with setup note (client, M1.5) |
| `home/home-footer.tsx` | The homepage footer, from the Marketing `Footer` (server component, M1.5) |
| `site-header.tsx` → `HomeHeader` | The homepage variant of the site bar |
| `code.tsx` → `InstallCommand` | One-line install command; shares the package-manager hook with `InstallTabs` |
| `lib/package-manager.ts` | The package-manager store every install command reads (M1.6) |

Library: one addition, the `.sui-core` scope (`packages/react/no-fonts.css`),
documented in `MARKETING_DESIGN.md` with a changeset.

## Interactions (all local, mock data)

Brand (6 colors, scoped to the demo); period 7D / 30D / 12M (KPIs and chart);
sidebar views Overview / Orders / Customers; search; status filter (checkbox
menu); row menu (mark as shipped, refund); Ship on the phone updates the
dashboard and the other way round; order alerts switch; toast on each change;
copy the install command; package manager menu (npm, pnpm, yarn, bun,
remembered).

## Responsive strategy

- ≥ 1024 px: dashboard in a BrowserFrame, the phone hanging off its lower-left
  corner over the empty part of the sidebar.
- 768–1023 px: dashboard only; its density follows its own width (container
  queries): the orders table moves out of the overview, columns drop.
- < 768 px: the phone app is the demo; stacked full-width actions.

## Known limitations

- The docs pages keep their own header; only the homepage uses `HomeHeader`.
- "Components" links to the docs index at its Components group; there is no
  components overview page yet.
- The chart is presentation-only SVG until M2.
- The dashboard has a fixed height (30 rem) so switching views does not move
  the page; long data would be clipped.

## M1.3 · Interactive component showcase

Right after the hero, replacing the old features grid: eyebrow "Components",
"Small pieces. Complete experiences.", the description, a brand picker and
"Explore all components →" (to the docs index's Components group).

**Look.** The section and the tiles wear the Marketing look (Geist, hairline
tiles, `rounded-mk-xl`); each tile's stage is `sui-core`, so the examples show
the core look (Open Runde, pill controls, 16 px menus, the spring). Each tile
ends with the components it uses, each linked to its docs page: the discreet
documentation link. No nested cards, gradients or extra shadows.

**Brand.** The hero's brand state moved into `DemoBrandProvider` (page level,
around the hero and the showcase). The hero demo and the showcase both read it;
each has a picker (`name` differs), so a color picked in either recolors both.
The page keeps SolidUI's neutral brand. Selects and menus portal into a
`sui-core` element inside the themed area, so they take the brand and core look.

**Examples** (local state, mock data, every control works):

| Tile | Components | Interactions |
|---|---|---|
| Account settings | Avatar, Input, Field, Button, Badge | Initials follow the name; email validation; Unverified badge after an email change; save with loading and toast; cancel |
| Image upload | FileUpload, Progress, Alert, Toast | Pick or drop images (or two generated samples); per-file and total progress (simulated); rejection Alert; success Alert and toast |
| Checkout | QuantityStepper, Input, Button, Badge | Quantities, free shipping from $150, promo code (`SOLID10`, error otherwise), pay with loading, then a success view at the same height; start over |
| Date selection | Calendar (range) | A stay is suggested next month; pick dates, nights and price update; Reserve, Held badge, toast |
| Notifications | Switch, Checkbox, RadioGroup, Fieldset, Field | The master switch disables the rest; a live summary of the choices |
| Team management | Avatar, Select, DropdownMenu, Badge | Change roles (Select); resend, copy email, remove with Undo (menu); invite with validation, up to 5 seats |

The calendar renders after hydration (a placeholder of its size first): the
page is static, and "today" at build time is not the visitor's today.

**Layout.** From 1280 px, three columns of two tiles, each column split at its
own height; the tiles are direct grid items placed on four auto rows, so the
bottoms line up with little space left over (about 10–20 px). 768–1279 px: two
columns, in an order that pairs tiles of similar height. Below 768 px: one
column, the first four tiles and a "Show 2 more examples" toggle
(`aria-expanded`). Padding inside a tile follows the tile's width (container
query). Three columns start at 1280 px rather than 1024 px: at 1024 a column
would be 256 px of content, too narrow for the calendar and the team rows.

**Checked.** Every interaction in light and dark (browser automation);
375–1920 px, no horizontal overflow, no console errors; keyboard order tile by
tile, visible focus rings; overlays open next to their trigger inside the core
scope; brand sync. Homepage bundle: 10.1 kB → 16.7 kB route JS, 266 → 273 kB
first load (the newly used components: Calendar, FileUpload, Select…).

**Known limits.** Adding files or members makes a tile taller, so the grid grows
and the others stretch a little. Sample images are generated SVGs of a few
hundred bytes; uploads are simulated and nothing leaves the browser.

## Refinements recorded for M1.6

Resolved in M1.6 (`docs/WEBSITE_QA.md`): more of the demo at 1280 × 720
(+48 px); Graphite compared with Blue and Emerald and kept as the default;
continuity between sections reviewed after M1.5 (alignment, rhythm, buttons).

## M1.7 · Documentation redesign

Bring the docs (`/docs/*`) into the same language as the new site. The first
step, done ahead of the roadmap because the sidebar's hierarchy read inverted
(group headings smaller than their links), is the side navigation below. M1.7.1
(visual direction and three pilot pages: `/docs`, `/docs/button`,
`/docs/install`) and M1.7.1.1 (platform and URL sync, Geist Mono, search index
on demand, search context, copy accuracy) are merged in one pull request
(PR #51, e1bd2e4) and in production; they are the base for the catalog
migration. M1.7.2 moves the six form pages (Input, Field, Textarea, Checkbox,
RadioGroup, Switch) onto the Button layout; it passed the independent review and is pending
integration.
Decisions, architecture and checks are in `docs/DOCUMENTATION_REDESIGN.md`. Since M1.7.1
the mobile chip bar is replaced by a navigation drawer, and the sidebar
typography below is unchanged.

**Sidebar refinement** (`apps/docs/src/components/docs-shell.tsx`, desktop
side navigation only; the mobile chip bar, breadcrumb and pages are unchanged):

| Element | Spec |
|---|---|
| Family | Geist (`font-marketing` on the nav) |
| Group heading | 14/20, 600, `text-ink` |
| Link | 14/20, 400, `text-ink-2`; 32px tall, 12px side padding, 6px radius (`rounded-mk-sm`) |
| Current link | 500, `text-ink`, `bg-fill`, no shadow (was brand ink on a raised surface) |
| Hover | `bg-fill/60`, `text-ink`; weight unchanged, so nothing moves |
| Focus | `focus-ring` (2px solid, 2px offset) |
| Spacing | 28px between groups, 8px heading → first link, 2px between links |

Tokens only, no hard-coded colors; light and dark come from the scheme. Kept: the
structure (`docsNav`), `aria-current="page"`, the sidebar's own scroll and the
scroll to the current link, keyboard order.

Checked at 1440 in light and dark on `/docs`, `/docs/colors`, `/docs/typography`,
`/docs/button` and `/docs/hero`: computed sizes, weights, line heights, colors,
item height, padding, radius and spacing; hover without a size change; focus
ring; Enter navigates and `aria-current` follows; `/docs/hero` opens with the
sidebar scrolled to its link; no console errors; at 390 the sidebar stays hidden
with no overflow.

## M1.4 · Theme builder preview

A section after the showcase that lets a visitor try the theme engine: pick a
color and see the complete theme SolidUI makes from it. Export and the detailed
contrast report stay in `/theme`.

**Placement.** Hero → Showcase → Theme preview → (M1.5 sections), all three demos
inside `DemoBrandProvider`. The old "Make it yours in a minute" banner (a call
to the theme builder) is removed: this section does its job, with a real
preview, and two calls to the same page would compete.

**Look.** `Section tone="panel"` (one step darker than the canvas, hairlines top
and bottom) to set it apart from the showcase without color. From 1280 px two
columns, 2 : 3: intro, presets, hex field and the call on the left; on the
right one hairline frame holding the example in light and dark side by side,
then the tokens and the contrast count. 768–1279 px: the intro and the controls
side by side above the frame. Below 768 px: one column, and a Light / Dark
segmented control shows one example (and the matching row of tokens).

**Copy.** Eyebrow "Theming"; "One color. / A complete theme."; "Pick a brand
color and SolidUI derives the rest: interactive states, readable text pairs and
light and dark themes, checked for contrast and ready for web and native."
(adjusted from the brief: the engine derives and checks; it doesn't promise
every color passes). CTA "Open Theme Builder →".

**Theme architecture.** No new engine: `themeOf()` → `createTheme()` /
`defaultTheme`, `themeVars()` through `Themed`, `checkContrast()` from the tokens
package. Changes to the shared brand state:
- `DemoBrandProvider` derives the theme from `useDeferredValue(brand)`, so the
  hex field and the native picker stay instant while the three demos repaint at
  a lower priority (dragging the picker stays smooth).
- Preset themes are built once (a map); a custom color builds its own.
- `BrandPicker` no longer falls back to the first preset: a color that isn't a
  preset reads "Brand Custom", checks no radio and shows a seventh swatch
  (`role="img"`, "Custom, #FF6B35"). Matching is on the normalized value, so
  typing `#0053CC` selects Blue in all three pickers.
- `lib/theme-url.ts`: `normalizeHex` (the theme builder's own `normalize`, now
  shared), `parseHex`, `themeBuilderHref`. The homepage imports none of the
  theme builder's page code.

**Hex field.** Core `Field` + `Input` (Marketing scope outside the demos).
Complete 6-digit values apply as you type; incomplete ones keep the last valid
theme and show no error until you leave the field; text that can never be a
color (other characters, more than 6 digits) shows the error at once
("Use 6 hex digits, like #0053CC.", wired with `aria-invalid` and
`aria-describedby`). Paste accepts `0053cc`, `#0053CC`, padded with spaces, and
shows it normalized. Enter normalizes, Escape restores the current color. The
swatch holds a native color picker. Reset (inside the field, shown when there
is something to undo) restores Graphite. Shorthand `#abc` is not accepted:
applying it while typing would repaint the page halfway through a 6-digit value.

**Light and dark.** Each half is a `Themed` area with an explicit scheme class
and the brand's inline variables for that scheme, plus `color-scheme`, so the
comparison holds in a light or a dark site. `sui-core` sits on the same element,
so the inline variables (shadows included) win over the copies it restores. One
state drives both halves (tasks, switch, draft): a change in one shows in the
other. Each half is a named group ("Light example", "Dark example").

**Example.** Northwind, a small project: brand mark with on-brand text,
"Mark all done" (secondary, disabled when done), tinted status badge (success
when all done), progress, three tasks with checkboxes, a task field with a
primary Add (disabled when empty or at 4 tasks), a switch. All core components.

**Tokens.** `brand`, `brand-hover`, `brand-press`, `brand-tint`, `brand-ink`,
`on-brand`, `focus`: a column per token, a row per scheme, values straight from
the theme. A swatch copies its uppercase hex; the tooltip shows scheme and value,
a check mark (black or white by contrast) shows for 1.5 s, and a polite live
region announces "Copied brand-hover, dark: #…". Tooltips portal inside the
section to keep the Marketing look.

**Contrast.** `checkContrast(theme)` memoized on the theme; the count comes from
the results (62 today). All pass: "62 of 62 contrast checks pass across light
and dark, against WCAG AA." Otherwise: "N of 62 contrast checks need attention.
A deeper or more saturated color usually fixes them. See the pairs" (link to
`/theme` with the color). The color is kept either way. Pure white and pure black
pass (the engine shifts them); `#EE1100` is an example that fails one pair
(light `on-brand` on `brand`).

**Theme builder link.** `/theme?brand=rrggbb` (its existing format, no `dark`,
no `accent`), so it derives the same dark brand as the homepage; the default
brand links to plain `/theme`, which starts with the near-white dark pair the
homepage uses too. Checked for a preset, a custom color and the default, on
arrival and after a refresh: same light brand, dark brand and accent.

**Motion.** Swatches 150–200 ms color transitions, press scale on the token
swatches, copy feedback 1.5 s; all off under `prefers-reduced-motion`.

**Checks.** Browser automation, light and dark site (145 checks each, 0 fail):
every preset; typed custom `#FF6B35`; white; black; invalid and too-long input;
incomplete typing then blur; Escape; paste with no #; typed lowercase without #;
native picker; reset; hero and showcase pickers driving the section and all
three pickers agreeing (never Graphite for a custom color); the page brand
staying neutral; preview canvases independent of the site scheme; shared state
light ↔ dark; copy (clipboard, check mark, announcement, clears); contrast text
against `checkContrast`; the failing state; keyboard order (presets → color
picker → hex → reset → CTA → example) and arrow keys; theme builder on arrival
and refresh; the 390 px Light / Dark switch. No horizontal overflow at 375,
390, 430, 768, 1024, 1280, 1440, 1920 in both schemes; no console errors.
M1.3 (31) and the sidebar (61) checks still pass.

**Bundle.** `/`: 16.7 kB → 19.9 kB route JS; first load reported 273 kB →
249 kB (Next grouped the shared chunks differently; the route's own code grew).
`/theme`: 6.86 → 6.93 kB.

**Known limits.** No `#abc` shorthand. The two examples are both interactive, so
keyboard users pass through the controls twice (each half is a named group). The
copied value is uppercase hex only (no RGB / HSL). Nothing is persisted: a
reload starts from Graphite (by design for this milestone).

## M1.5 · Platform and developer experience

**Placement.** Hero → Showcase → Theme preview (the three share the demo brand)
→ Cross-platform → Developer experience → Final CTA → Footer. The last four sit
outside `DemoBrandProvider`, so a custom demo color never reaches them: they
keep the site's neutral brand. `landing.tsx` (the old "Write it once in your
head") is deleted; nothing else used it.

**Variety.** The page above already has a dashboard, a bento and a theme frame,
so these sections change register: code (graphite panel), an editorial list with
hairlines (no cards), a full-width graphite band, then a light footer. Left
aligned throughout, so the end of the page does not repeat the centered hero.

**Cross-platform (M1.5.1).** Eyebrow "Cross-platform", "Learn once. / Build for
both." Copy says *shared component names, familiar props and one set of tokens*
and that events, keyboards and icons stay native: no claim of identical APIs or
parity. Three examples, each a complete file that type-checks against its
package:

| Tab | File | Shows |
|---|---|---|
| Buttons | `Actions.tsx` | `variant`, `onClick` → `onPress`, icon child → `leftIcon` |
| Form field | `EmailField.tsx` | `Field` + `Input`, `type="email"` → `keyboardType`, `onChange` → `onChangeText`, `leading` → `leftIcon` |
| Loading state | `PayButton.tsx` | async handler, `loading` + `block` on both |

Icons: lucide-react on the web, phosphor-react-native in React Native (what the
docs and the playground use). From 1280 px the two files sit side by side; below,
a React / React Native switch shows one (the example and the platform are
separate states, so each survives a change of the other). Lines that differ get a
bar on the left and a lighter row; where one side has extra lines the other gets
empty rows, so the rest stays level (both columns are the same height). The bar
is shape as well as tint, and under the code the same differences are written
out ("Same on both" / "What changes", with words for screen readers between the
two terms). Copy, one per platform, copies the source string, never the DOM.

**Highlighting.** No new dependency: `code-lines.tsx` is a small TSX tokenizer
(modes for code, tags, children and `{…}`) and an LCS line alignment. It runs on
the server only; the client gets finished markup as props. Restrained colors on
the graphite (`dark` scope `bg-panel`), each over 7:1; punctuation `ink-2`,
numbers `ink-3`. 12 px code on phones, 13 px from 640 px, line height 1.75. The
`<pre>` is focusable (keyboard scrolling) with a visible ring; long lines scroll
inside the panel on phones, never the page.

**Developer experience (M1.5.2).** "Built for the way you develop." Six items,
each checked against the repo: TypeScript (props types exported, unions for
variants), accessible behavior (Radix for dialogs, menus, selects, tabs on the
web; Field wires label, hint and error on both), shared tokens (colors, type
scale, radii, control heights, motion: there is no spacing scale, so none is
claimed), themes from one color (`createTheme`, WCAG AA pairs, i.e. color
contrast only), Tailwind CSS v4 and the NativeWind preset, MIT. Nothing on size,
speed, tree shaking or popularity. Three contextual links: Foundations, Theming
guide, GitHub.

**Final CTA (M1.5.3).** `Section tone="dark"` (graphite in both site themes,
hairline on top), a grid that fades in from the right. "Start building with
SolidUI." / "From your first component to a complete product." Get started →
`/docs/install`; View on GitHub (`site.github`). On the right, `InstallCommand`
(the hero's: same package-manager menu and remembered choice) with a React /
React Native switch. Under it, what the command does not do: web needs
`styles.css` after Tailwind CSS v4; native also needs NativeWind, Reanimated,
Expo modules and the preset. "Setup guide" goes to that platform's part of
`/docs/install`.

**Footer (M1.5.4).** The library's `Footer`, `FooterBrand`, `FooterColumns`,
`FooterColumn` (a labelled `<nav>` each), `FooterLink`, `FooterBottom`.
Product: Components, Marketing, Theme Builder, Examples (the docs' Patterns).
Developers: Documentation, Installation, Theming, Foundations. Resources:
GitHub, Changelog (the React package's), Issues, npm. There are no GitHub
releases, so no Releases link. Bottom: MIT License (the repo's `LICENSE`),
author from `site.author`, and the credits of the site footer (Plush UI, Open
Runde, Montserrat), plus Geist, which the Marketing scope uses (SIL OFL). URLs
come from `lib/site.ts`. `SiteFooter` returns nothing on "/" (like the header
swap), so there is one footer; docs pages and `/examples` are unchanged.

**Checks** (`int15.mjs`, light and dark site schemes, 92 each, all pass):
order of the sections, one footer after `<main>`, the old section gone; for each
example both panes, the right imports, equal column heights, marked lines,
both copies equal to the source, the live announcement; arrow keys on the tabs,
Tab order, focus rings; h2 per section, h3 inside; the six features; CTA links;
install for both packages and the four package managers; the platform's setup
anchor exists; every internal footer link answers 200 and its anchor exists;
390 px: one pane, the switch keeps the example and the example keeps the
platform, no empty rows, code 12 px, scrolling inside the panel; no page
overflow and no console errors at 375, 390, 430, 768, 1024, 1280, 1366, 1440
and 1920. The examples were type-checked in their workspaces (web in `apps/docs`,
native in `apps/playground`), with a negative run to confirm the check bites.

**Bundle.** `/` 19.9 kB → 21.3 kB. The gzipped JS the page and layout load:
271.5 → 274.0 kB (+2.5 kB). Next's "First Load" reads 249 → 277 kB because the
footer imports `Logo` from the module the layout already loads, so that chunk
is now counted for the page too; the bytes downloaded barely change.

**Known limits.** The highlighter only knows the TSX these examples use. No live
preview of the components (the page has three live demos already; a web render
would not show React Native). (The package-manager choice now syncs live
between install commands: fixed in M1.6.) The footer has no copyright line (the license names `bilursag`, the
site the author's name); "Made by" uses `site.author`.

## M1.6 · Quality assurance and refinement

Full report, measurements and remaining issues: `docs/WEBSITE_QA.md`.

- **Package manager.** One store (`lib/package-manager.ts`) read with
  `useSyncExternalStore`: every install command and every tab follows a change;
  server and hydration render `npm`; storage failures and bad values handled;
  key `solidui-pm` kept. Unit tests in `apps/docs/test/`, run by `npm test`.
- **Anchors.** `scroll-padding-top` on the scroller from `--site-header-h`,
  `--docs-bar-h` and `--anchor-gap` (`globals.css`); the docs shell measures its
  bar. Replaces the per-target scroll margins. 16–22 px below the bars at every
  width, by direct URL, link, refresh, back and forward and search.
- **Hero.** `lg-short` spacing (above). Geist preloaded on the homepage.
- **Accessibility fixes.** Contrast of chart captions, palette hint and marked
  line numbers; the search button's name holds its visible label and the palette
  gives focus back; the footer credit link is underlined; FileUpload's group
  is named; "(you)" moved so desktop team emails show whole.
- **SEO.** Tagline and description follow the homepage's positioning; the
  social card's headline reads the tagline.

## M1.6.1 · Final polish and Hero performance

Full measurements: `docs/WEBSITE_QA.md` (M1.6.1).

- **Hero text without entrance.** `HeroContent` in `home-hero.tsx` gets
  `animate-none!`: the announcement, title, lead, actions and install command
  render visible (no opacity 0) from the server HTML on. `!important` because
  `cn` keeps the library's `animate-mk-rise` next to it (tailwind-merge doesn't
  know that class), so the override must not depend on utility order.
  `HeroVisual` keeps `mk-rise`; microinteractions and reduced motion are as
  before. The library's `HeroContent` default is unchanged.
- **Geist fallback.** `globals.css` defines `"Geist Fallback"` (Arial scaled to
  Geist's widths per weight band and its ascent/descent) and puts it after
  Geist in the site's `--sui-font-marketing`. Without it, visible hero text
  shifted when Geist arrived just after first paint on slow phones (CLS
  0.009); with it CLS is 0. Site-only: the library's font stack is untouched.
- **Encore.** `/examples/landing` is `noindex, follow`; still public, linked
  from the docs, outside the sitemap.
- **Result** (production, Lighthouse, medians of 5, A = M1.6, B = M1.6.1):
  mobile with DevTools throttling LCP 3,144 → 1,995 ms, Perf 92 → 98, CLS 0;
  simulated mobile from no LCP (no score) to Perf 91 / LCP 3.46 s (a Lantern
  modelling limit, explained in the QA report); desktop 99 → 99, LCP element
  now the title. No JavaScript change; +0.2 kB CSS.
- **Out of scope, documented for later:** Calendar contrast (library), keyboard
  access to code blocks (addressed in the docs by M1.7.1: a code block is a
  focusable region only while it overflows), `main` on `/theme`, permanent E2E
  tests.

## Next

Integration of M1.7.2 (form components), then M1.7.2.1; see
`docs/DOCUMENTATION_REDESIGN.md`.
