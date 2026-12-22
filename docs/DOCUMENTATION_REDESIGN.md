# Documentation redesign (M1.7)

Working notes for the documentation experience of `apps/docs` (`/docs/*`).
Read this first in a new session. Roadmap: `docs/ROADMAP.md`. Homepage notes:
`docs/WEBSITE_REDESIGN.md`.

## Status

| Stage | Status |
|---|---|
| Sidebar refinement | Done, visually reviewed (see `WEBSITE_REDESIGN.md`, M1.7) |
| M1.7.1 Visual direction and three pilot pages | Done, merged with M1.7.1.1 (PR #51, e1bd2e4), in production: the base for the catalog migration |
| M1.7.1.1 Pilot refinement | Done, merged (PR #51), in production (see below) |
| M1.7.2 Form components | Reviewed and approved (independent review; its two corrections re-reviewed and approved), pending integration (see Form components) |
| M1.7.2.1 | Next, after M1.7.2 is merged (see Next stages) |

M1.7.1 covers three pages: `/docs` (documentation home), `/docs/button`
(primary pilot) and `/docs/install` (guided install). Every other page keeps the
original layout and is reached through the same shell. M1.7.1.1 fixes the
platform and URL sync and closes technical and editorial items, with the
approved design unchanged. Worked in the worktree `../SolidUI-docs-redesign`,
branch `feat/docs-redesign` from `main` at cffcaa6. As an agreed exception to
one stage per pull request (`docs/DEVELOPMENT_WORKFLOW.md`), M1.7.1 and its
refinement M1.7.1.1 are integrated in a single pull request (PR #51).

M1.7.2 moves the form pages onto the same layout: `/docs/input`, `/docs/field`
(Field and Fieldset), `/docs/textarea`, `/docs/checkbox`, `/docs/radio-group`
(RadioGroup and RadioGroupItem) and `/docs/switch`. Worktree
`../SolidUI-docs-form-components`, branch `feat/docs-form-components` from
`origin/main` at e1bd2e4.

## Visual direction

Editorial, compact, professional: a reference you read and scan, not a
marketing page.

- Geist for the interface, Geist Mono for code (M1.7.1.1; see Code font).
- Graphite palette from the existing tokens, light and dark; no new colors in
  `packages/tokens`.
- 1 px low-contrast hairlines (`border-mk-line`) separate things; no shadows
  except where something floats (popovers, the drawer).
- Small radii: containers 8 px (`rounded-mk-md`), code 8 px, controls 6 px
  (`rounded-mk-sm`), inline code 4 px.
- Lists and tables over cards; one accent of weight per area.

## References inspected

All pages answered 200 and were captured at 1440 and 390 px (screenshots and
computed metrics kept outside the repository).

| Site | Pages | What we took |
|---|---|---|
| Stripe docs (primary) | home, `/api`, `/payments/quickstart` | Home as grouped link lists under short headings, no large cards; numbered quickstart steps; a chip platform selector that persists; body 16/26 in guides, 14/22 in the API; 13 px monospace code |
| Vercel docs | home, a guide | Geist; restrained grey palette; "On this page" at 14 px |
| shadcn/ui | Button | Preview / Code tabs; h1 30/600; body 15/26; sidebar 14/500 |
| Radix | a primitive | API tables with Prop / Type / Default; 250 px sidebar |
| Tailwind CSS | a guide | 240 px sidebar; prose 16/28; long-form steps |

## Typography

Docs-only tokens in `apps/docs/src/app/globals.css` (`text-doc-*`), inside the
`.sui-docs` scope. They are not library tokens.

| Role | Token | Size / line height | Weight |
|---|---|---|---|
| H1 | `text-doc-h1` | 28→36 px fluid / 1.15, −0.03em | 600 |
| H2 | `text-doc-h2` | 20→24 px fluid / 1.3, −0.02em | 600 |
| H3 | `text-doc-h3` | 17 / 1.4, −0.01em | 600 |
| Intro | `text-doc-lead` | 16 / 1.65 | 400 |
| Body | `text-doc-body` | 15 / 1.7 | 400 |
| Secondary | `text-doc-small` | 14 / 1.6 | 400 |
| Sidebar | unchanged (approved): 14/20 | | 400 / 600 |
| TOC | `text-doc-nav` | 13 / 1.5 | 400, 500 active |
| Code | `text-doc-code` + `font-doc-mono` (Geist Mono) | 13 / 1.6 | 400 |
| Caption | `text-doc-caption` | 12 / 1.5 | 400–600 |

The library's `cn` (tailwind-merge extended with the library's tokens) reads
`text-doc-*` as a color and drops it next to a `text-ink*` class, so the docs
components join classes with `lib/cx.ts` (a plain join).

### Code font (M1.7.1.1)

Geist Mono, variable, self-hosted from `@fontsource-variable/geist-mono` (the
only dependency added; OFL-1.1, the same family of package as the Geist the
library already ships). Nothing in the project could be reused: the only
copies on disk are Next's internal dev-tools assets.

- `globals.css` imports the package's `wght.css` (normal style only): its
  `@font-face` rules are split by `unicode-range`, so a page downloads only the
  subsets its code uses (Latin, 22.6 kB, on every docs page so far) and only
  where text uses `font-doc-mono`. Never on `/` or `/theme`; nothing preloads it.
- Used by `font-doc-mono`: code blocks (`<pre>` and its `<code>`: Tailwind's
  base styles give `<code>` its own monospace, so the class is on both), file
  names, inline code, prop names and types, the playground's selects and the
  docs' install commands (`InstallCommand font="font-doc-mono"`; the homepage
  keeps `font-mono` and renders byte-identical to `main`). Sizes unchanged.
- Until it loads: "Geist Mono Fallback" (Menlo, size-adjust 99.65 %) and
  "Geist Mono Fallback Consolas" (109.13 %), sized to Geist Mono's 0.600 em
  advance, so lines keep their length. Measured layout shift from the swap,
  with the font held back 2.5 s: 0 at 390, 768 and 1440, light and dark.
- Previews keep the components' own fonts (Open Runde in the Button preview).

Syntax colors (`--doc-syn-*`, light and dark) are all ≥ 5:1 on the code
background, the surface and the canvas.

## Layout and breakpoints

| Width | Layout |
|---|---|
| < 1024 | One column. A sticky bar under the header: Menu (drawer with the whole navigation), where the page sits, and "On this page" (popover) on article pages |
| 1024–1279 | Sidebar 232 px + content. Article pages keep the sticky bar for "On this page" (the index column doesn't fit yet) |
| ≥ 1280 | Sidebar 232 + content (up to 840) + "On this page" column 208, sticky |
| max | Container 1440 px (`max-w-[90rem]`), centered |

Running text is capped at 46 rem (`PROSE`); previews, code and tables use the
whole column. The docs header widens to the same container (`/docs/*` only;
the home header is untouched).

Anchors: one `scroll-padding-top` on `html` (site header + docs bar + gap).
Each bar variant (`index`, `article`, `page`) has a first-paint height in CSS
(the browser jumps to `#id` before scripts run); the shell then sets the
measured height, also synchronously on every page change so a search jump to
another page uses the new bar's height.

## Component architecture

New, in `apps/docs/src/components/docs/` (server unless noted):

| Component | Role |
|---|---|
| `article.tsx` | `DocsArticle` (breadcrumb, H1, intro, meta row, sections, pager, TOC column), `ArticleSection` (h2), `ArticleSubsection` (h3), `Prose`, `InlineCode`, `DocsPager` |
| `toc.tsx` (client) | `TableOfContents` and `TocMenu`: headings marked `data-toc` and visible; scrollspy; a click replaces the hash (no history entry), scrolls (instant under reduced motion) and focuses the heading; hidden below 3 items |
| `platform.tsx` (client) | `PlatformSelector` (radio group, arrow keys), `choosePlatform` (store + URL), `describeAnchor`, `usePlatform`, `PlatformSync` (malformed hashes tolerated) |
| `platform-boot.tsx` | Inline boot and hash scripts, `PlatformOnly` |
| `component-preview.tsx` (client) | `ExampleFrame` (Preview / Code tabs, copy), `ButtonPlayground` (controls, reset, preview-only theme) |
| `code-frame.tsx` (client) | `CodeFrame`, `CodePre`, `CopyButton`: file name, highlighting, copy with a spoken confirmation, focusable region only while overflowing |
| `highlight.tsx` | Small highlighter (TSX reuses the homepage tokenizer; bash and CSS: comments and strings) |
| `props-table.tsx` | `PropsTable`: Prop / Type / Default / Description, row anchors `page-prop-name`, platform-only rows, stacked below 640 px |
| `scroll-region.tsx` (client) | Wide tables: a focusable, labelled region only while they overflow |
| `steps.tsx` | Numbered steps with h3 anchors |
| `code-block.tsx` | `CodeBlock` for the original pages, on `CodeFrame` |

Libraries: `lib/platform.ts` (no React; tested: store, inline scripts, `urlForPlatform`, `hashId`, `labelWithPlatform`), `lib/search-entry.ts` (the index entry type), `lib/button-code.ts` (the
playground's code; tested), `lib/slugify.ts`, `lib/cx.ts`.

Reused: the library's `Button`, `Popover`, `Dialog` (drawer), `InstallCommand`
and its shared package-manager store, the sidebar `NavTree`, the search palette.

### Search (M1.7.1.1)

- The section and prop index is a chunk of its own (`import()` in
  `docs-search.tsx`), fetched once per page load when the pointer or focus
  reaches the search button, or when the palette opens (⌘K, Ctrl+K, /). The
  palette opens at once; page names, tokens and site commands don't need the
  index. While it loads, a live region under the list says "Loading sections
  and props…" and "No results" waits; if it fails, the region offers "Try
  again". After the first load every opening reuses it.
- Entries record the platform of the content they sit in
  (`scripts/platform-ranges.mjs` reads `<PlatformOnly platform>` around a
  heading, or `platforms: ['…']` on a prop row). The result shows it beside the
  page, "Install · React" / "Install · React Native" (`labelWithPlatform`), the
  platform name is a search keyword, and the result opens the page on that
  platform. Any future page with `PlatformOnly` gets this without changes.
  The hint uses secondary ink (it was tertiary, 3.5:1) since it now carries
  the difference between results.

Pages opt into the new layout with `layout: 'article'` in `lib/docs-nav.ts`;
they then get their own route (`app/docs/button`, `app/docs/install`, and since
M1.7.2 the six form pages) and are left out of `[slug]`. The search index script reads their section titles and
prop rows.

## React and React Native

One page per component, both platforms.

- `<html data-docs-platform>` holds the platform shown; CSS hides the other
  platform's content (`data-platform-only`). Both are rendered on the server,
  so there is no hydration mismatch and no layout jump.
- Order: `?platform=` → a `#hash` inside one platform's content → the
  remembered choice (`localStorage`, `solidui-platform`) → React. The two
  first are set by inline scripts before the first paint. Links that only have
  a hash (`/docs/install#react-native-expo-nativewind-v4`) keep working.
- A platform from the URL is shown, not remembered: a shared link doesn't
  change the visitor's preference.
- An explicit choice (the selector, click or arrow keys) is remembered and
  written into the URL (M1.7.1.1, `urlForPlatform` in `lib/platform.ts`):
  `?platform=react|native` is set, other query parameters are kept in place,
  a hash in shared content is kept, a hash in the other platform's content is
  replaced by its counterpart or, without one, removed; unknown or malformed
  hashes are left alone. The history entry is replaced (no new entry, no
  scroll), so a reload or a copied link shows the chosen platform.
- Counterparts are declared where the anchor is: `equivalent="…"` on
  `ArticleSection`, `ArticleSubsection` or `Step` renders
  `data-platform-equivalent`. On the install page each guide's section and its
  prerequisites, install, styles and first-component steps point to the other
  guide's; "Configure your project" (React) has none. The Button page's
  one-platform sections (As a link, Haptics) and props have none.
- Client navigation keeps the platform unless the new URL names one. A search
  result inside one platform's content opens the page with `?platform=` (shown,
  not remembered); on the page already open the entry is replaced.
- React Native has no live preview: there is a short note and the code. No
  Expo Snack or react-native-web.
- Props and examples come from the components' sources; every sample and
  every playground output type-checks against the packages (M1.7.1: 336 Button
  outputs per platform; M1.7.2: see its verification).

## Form components (M1.7.2)

### Shared playground

Four parts, kept apart so each page adds only what is its own:

- **Options** (`lib/<component>-code.ts`): the option lists, their defaults and
  `<component>Code(options, platform)`, pure functions with no React. They
  build JSX with the small helpers in `lib/jsx.ts`: `jsLiteral` (a single-quoted
  literal from `JSON.stringify`, so quotes, backslashes, newlines and U+2028/9
  are escaped), `jsxAttr` (`name="text"` when the text is safe in a JSX
  attribute, otherwise `name={'…'}`), `element` and `imports` (sorted, merged,
  `type` imports last). No `eval`, no string templates of visitor text.
- **State** (`playgrounds/use-options.ts`): `useOptions(defaults)` gives the
  options, a setter, `pristine` and `reset`. What the visitor types or ticks in
  the preview (Input's text, Checkbox's state, RadioGroup's value, Switch's
  state) is separate state in the playground: changing an option keeps it, it
  never reaches the code, and Reset clears both. One exception: Input's Type
  clears the text when it enters or leaves `password` (see Review corrections).
- **Frame** (`Playground` in `component-preview.tsx`): Preview and Code tabs,
  the preview's own light or dark theme, Reset (disabled while everything is at
  its start), copy (the code of the platform shown, read at click time), the
  React Native note and the options fieldset. Option controls:
  `PlaygroundSelect`, `PlaygroundCheck`, `PlaygroundChecks`, `PlaygroundText`.
- **Preview** (`playgrounds/<component>.tsx`, one client file each): the live
  component, built from the same options as the code.

Each route imports only its own playground; the pages stay Server Components.
Button's playground moved onto the frame with the same DOM (one wrapper gains
`flex-wrap` and the controls a `disabled:` style, inert while enabled).

### Page pieces

`component-page.tsx` (server): `ComponentMeta` (platform selector and the
source link of each platform), `Example` (title, anchor, counterpart,
per-platform description and code, preview), `InstallBody`, `PlatformTable`,
`RelatedComponents` and `LegacyAnchors`. Button uses them too, with its
content unchanged.

### API tables and anchors

- A page with two components gives the second one's rows `of: 'Fieldset'` or
  `of: 'RadioGroupItem'`: the row id becomes `field-prop-fieldset-hint`, the
  search title "Fieldset hint" (`propAnchor` in `props-table.tsx`, the same
  rule in `scripts/search-index.mjs`).
- Anchors of the old pages that no longer name one row (`input-prop-leading-trailing`,
  `radio-group-prop-value-defaultvalue`, `field-prop-hint-error`…) are kept as
  `aliases` on the row that now documents them, or as `LegacyAnchors` inside the
  paragraph that does (`input-prop-field-label-hint-error`,
  `checkbox-prop-name-value-required`). `test/form-pages.test.mjs` lists every
  old anchor and fails if one disappears.
- Field's "Disabled group" (React, `disabled` on Fieldset) and "Disabling a
  group" (React Native, `editable={false}` on each control) are counterparts.

### Decisions

- The library is the source of truth: props, defaults and behaviour were read
  from `packages/react` and `packages/native`. Where the library differs from
  what a reader would expect, the page says so and the item is listed under
  Limitations; the library is not changed in this stage.
- Input on React Native: an HTML `type` has no equivalent. The playground's
  Type writes `keyboardType`, `autoComplete`, `autoCapitalize`,
  `secureTextEntry`, `inputMode` or `enterKeyHint`, and the page has a table
  of them. Disabled is `editable={false}`, the leading icon is `leftIcon`.
- Labels follow each platform: on React a wrapping `<label>`, or `id` and
  `aria-describedby` when there is a description; on React Native the
  components' `label` and `description` props, or `accessibilityLabel`.
- Checkbox with "Indeterminate" writes a controlled component with
  `useState<CheckedState>`; the Select all example derives the parent's state
  from the items.
- Textarea: `maxRows` only does something with `autoResize` on React; React
  Native always grows, so the playground writes it there without `autoResize`.
  On React, Max rows is disabled while Auto-resize is off. Max rows is never
  below Rows: the select offers only `none` and the limits that fit, raising
  Rows past the limit carries it up to the first limit that fits, and
  `textareaCode` normalizes whatever options it gets.
- Input: what was typed is cleared when Type enters or leaves `password`, so a
  hidden value is never shown as text; Size, Icon and the other options keep
  it. The Show password example is untouched: there revealing is the
  visitor's explicit action.
- Switch documents when to use it rather than a Checkbox, and its examples
  apply at once (no submit).
- Samples get `'use client'` when they use hooks on React, never on React
  Native.
- Demo inputs set `autoComplete="off"`; nothing typed is stored, put in the
  URL or sent.
- Search: on phones a long result title takes up to two lines (breaking
  between camelCase words, "RadioGroup / Item value"), and the page and
  platform hint stays whole, wrapping within 40 % of the row. Desktop
  unchanged.

## Incremental migration

1. Add `layout: 'article'` to the page in `docs-nav.ts`.
2. Create `app/docs/<slug>/page.tsx` with `DocsArticle` and the pieces of
   `component-page.tsx`; move the section out of the legacy component file and
   remove it from the `[slug]` map.
3. Props as `ApiProp[]` (one source for the table and the search index), one
   row per line; examples as `{ react, native }` strings next to their
   previews. A playground is a `lib/<component>-code.ts` (options and code,
   tested in `test/playground-code.test.mjs`) plus a client file in
   `components/docs/playgrounds/` on `Playground`.
4. Add the slug to `articlePages` in `scripts/search-index.mjs`; keep every
   anchor the old page had (prop row ids follow `page-prop-name`). Wrap
   one-platform content in `PlatformOnly` (the index reads it) and give its
   sections `equivalent="…"` where the other platform has the same section.
5. Run `npm test`, the functional checks, and type-check the samples.

Original pages keep working meanwhile: same shell, sidebar, search, pager, and
the demo view switch.

## Verification (M1.7.1)

- Responsive: 12 widths × 2 schemes × 3 pages (320 to 3440): no horizontal
  overflow, no console or hydration errors. 200 % zoom (1280 and 1440 wide):
  no overflow.
- axe-core 4.11 (WCAG 2.0/2.1 A/AA, 2.2 AA tags) at 320, 390 and 1440, light
  and dark: no violations; the items left for review are contrast checks axe
  couldn't resolve (text under the sticky header or the sidebar's fade, the
  ⌘K key). This is not a WCAG conformance claim.
- 58 functional checks in a browser: platform order and persistence, anchors on
  load and on client navigation, back and forward, TOC (hash without history,
  focus, scrollspy), drawer, copy equals the code shown, search into the other
  platform's content, the original pages, the old `/docs#slug` links.
- Unit tests: `test/platform.test.mjs`, `test/button-code.test.mjs`,
  `test/search-index.test.mjs`, `test/anchors.test.mjs` (updated).
- The homepage renders pixel-identical to production at 1440 and 390.

## Verification (M1.7.1.1)

Production build (`next build` in a copy of the worktree, so the dev server on
3100 kept running) and the dev server, Chromium headless.

- 47 unit tests in `apps/docs` (13 new for the URL after a choice, malformed
  hashes, shared links, search context and platform ranges).
- 53 browser checks: every case of the brief (React Native → React → reload,
  React → React Native → reload, no query, other query parameters, `#usage`,
  `#as-a-link`, shared links with no and with the opposite preference, Back and
  Forward, search, TOC and its mobile menu, unknown and malformed hashes), plus
  no history entry, no scroll movement, arrow keys, focus restore, original
  pages and `/docs#slug` links. 7 more for the index: not loaded with the page,
  loading message, failure and retry, reuse. No console errors.
- 3 pages × 6 widths (390–1920) × light and dark: no horizontal overflow, no
  errors; axe (WCAG A/AA) at 390 and 1440: no violations on the pages.
- Homepage byte-identical to `main` (cffcaa6) at 390, 768 and 1440, light and dark.
- Initial JS (gzip, scripts in each page's HTML), before → after: `/` 317.4 →
  302.7 kB, `/docs` 338.0 → 323.5, `/docs/button` 342.8 → 326.8,
  `/docs/install` 343.4 → 328.6, `/theme` 331.4 → 316.7 (−14.5 to −16 kB;
  about −68 kB uncompressed). The index chunk is 16.9 kB gzip (74 kB raw), on
  demand. ⌘K to section results: about 80 ms on a local connection, 0.8 s with
  400 ms RTT (with the loading message).

## Verification (M1.7.2)

Dev server on 3100; production build in an APFS copy of the worktree, served
on 3201; Chromium headless (Playwright 1.56 and axe-core 4.11 outside the
repository).

- Unit tests: 64 in `apps/docs` (47 before; new: `test/playground-code.test.mjs`
  for the JSX helpers, escaping and every generator, `test/form-pages.test.mjs`
  for registration, old anchors, search entries, counterparts and samples).
  116 in the repository.
- Samples: every sample on the seven article component pages and every
  playground output (2529 React and 2337 React Native files) type-checked
  against the packages with `strict` and `noUnusedLocals`: no errors.
- 95 browser checks: no console or hydration errors, no duplicate ids, no
  dangling `aria-*`/`for` references, on both platforms of all seven pages;
  typing kept when options change and never in the code; escaping of the
  placeholder; Reset of options, text and theme; copy equals the code shown,
  on both platforms; preview theme independent of the page; nothing in
  storage or the URL; Select all (mixed, all, none, one, Space); RadioGroup
  arrow keys and the disabled option skipped; Field validation (focus to the
  first error, `aria-invalid`, error in `aria-describedby`, success message);
  Switch preferences by keyboard; platform from the URL, from a hash, the
  counterpart on switching, `/docs#input`, old prop anchors.
- Responsive: 7 pages × 10 widths (320–3440) × light and dark, both platforms
  at 390 and 1440, 200 % zoom of 1280 and 1440: no horizontal overflow.
- axe (WCAG 2.0/2.1 A/AA, 2.2 AA, best practices) at 320, 390 and 1440, light
  and dark, both platforms at 390 and 1440: no WCAG violations. One best
  practice (`region`) at 390 on every page, Button included and in production:
  the mobile header's page name sits outside a landmark. This is not a WCAG
  conformance claim.
- Button: DOM equal to production apart from the inert classes above;
  screenshots at 1440 and 320 pixel-identical except the loading spinner's
  frame.
- Transfer (gzip, `next start`, 1440, second cold run), before → after:
  initial JS of each form page 359.2 → about 302.5 kB, fonts 285.4 → 257.0;
  `/` 271.9 → 274.1, `/docs/button` 297.2 → 301.2, `/theme` 286.6 → 288.9.
  The shared growth comes from the longer form descriptions in `docs-nav`
  (shipped with the search) and longer chunk ids; Button also loads the
  playground frame as a chunk now shared by seven pages. Search index on
  demand 17.3 → 19.5 kB. No React Native code in the web bundle; Geist Mono
  not loaded on `/` or `/theme`.

## Review corrections (M1.7.2)

The independent review found two reproducible problems; both are fixed in the
docs only (no package changed), and the re-review approved both fixes, which
closes the review of M1.7.2.

- **Textarea, Rows and Max rows.** Cause: the two selects were independent
  and `textareaCode` and the preview passed `maxRows` as chosen, so Rows 6,
  Max rows 4 and Auto-resize gave `<Textarea rows={6} autoResize maxRows={4} />`
  (min-height 156 px above max-height 112 px) on React and the same pair on
  React Native. Fix (`lib/textarea-code.ts`): `maxRowsFits`, `maxRowsChoices`
  (the select's options), `withTextareaRows` (a Rows change carries Max rows up
  to the first limit that fits), `normalizeTextareaOptions` (used by
  `textareaCode` and `textareaMaxRows`, so code and preview get the same
  effective value even from invalid options) and `maxRowsControlEnabled` (the
  select is disabled on React without Auto-resize, always on for React
  Native). The typed text is kept; Reset restores every choice.
- **Input, password text.** Cause: the playground keeps what was typed across
  option changes, Type included, so text typed as `password` was shown in
  plain text after switching to `text`. Fix (`lib/input-code.ts`):
  `updateInputPlayground` handles every option change; `kindChangeClearsValue`
  clears the text when Type enters or leaves `password`, in the same event as
  the type change, so the value is never drawn as text. Placeholder rules and
  Reset are unchanged; the value stays out of the code, the URL and storage.

Tests: 14 new in `test/playground-code.test.mjs`. Textarea: Rows 6 / Max 4,
4 / 4, 6 / 8, none, every combination on both platforms, a later Rows change,
Auto-resize on and off, React / React Native, Reset. Input: password → each
other kind, each kind → password, Size, Icon and other options keep the text
(password or not), placeholder kept, Reset, the code never holds the typed
value. 78 in `apps/docs`, 130 in the repository (116 before).

Verification: build, typecheck, tests, the site's production build (in a copy
of the worktree, with the dev server left on 3100) and `git diff --check`
pass. 192 browser checks (Chrome headless, Playwright outside the repository)
at 390 × 844, 768 × 1024 and 1440 × 900, light and dark, on React and React
Native: the scenarios above in the page, computed min-height ≤ max-height,
the Code tab matching the controls, the Show password example still
revealing on click, no horizontal overflow, no console errors.

## Limitations

- The index downloads on intent, not with the page: on a slow connection,
  typing straight after ⌘K (without hovering the button) shows "Loading
  sections and props…" for up to about a second before section and prop results.
- An explicit choice is written into the URL of the page it is made on; other
  pages reached afterwards keep the platform through the remembered choice,
  not the URL.
- The palette's Esc key hint (library `Kbd`) has an `aria-label` that axe
  flags as prohibited on that element; it is the library's and predates this
  stage.
- The shared docs shell (drawer, TOC menu, platform) adds about 9 kB of
  initial JS to `/docs` and to the original pages; the pilot pages are about
  51 kB lighter than before.
- `/docs` summaries are cut to two lines.
- The React Native playground app (`apps/playground`) isn't linked: it wasn't
  verified in this stage.
- Original pages use the new code frame for their code blocks; the theme
  builder keeps the original one.
- M1.7.2, library items documented, not fixed: on React, an `id` given to
  Input, Textarea, Checkbox or Switch inside a Field replaces the Field's id
  and breaks the label association (the pages say to put `id` on Field);
  Field has no `required` prop (`required` goes on the control, `optional`
  marks the others); React Native Fieldset has no grouping role and no
  `disabled`; React Native Input with `editable={false}` is not announced as
  disabled (to verify on a device).
- The mobile header's page name is outside a landmark (axe best practice
  `region`); it predates M1.7.2.

## Next stages

- M1.7.2 (form components): reviewed and approved, pending integration with
  its own pull request.
- M1.7.2.1 (next, after M1.7.2 is merged): scope set in its own brief; the
  rest of the catalog follows in groups, then foundations, marketing and
  patterns, with the steps above.
- Lazy-load the drawer and the TOC menu if the shell's cost matters.
- Retire the demo view switch once no page needs it.
