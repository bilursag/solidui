# Documentation redesign (M1.7)

Working notes for the documentation experience of `apps/docs` (`/docs/*`).
Read this first in a new session. Roadmap: `docs/ROADMAP.md`. Homepage notes:
`docs/WEBSITE_REDESIGN.md`.

## Status

| Stage | Status |
|---|---|
| Sidebar refinement | Done, visually reviewed (see `WEBSITE_REDESIGN.md`, M1.7) |
| M1.7.1 Visual direction and three pilot pages | Reviewed and approved, pending integration: the base for the catalog migration |
| M1.7.1.1 Pilot refinement | Reviewed and approved, pending integration (see below) |
| M1.7.2 Catalog migration | Next (see Next stages) |

M1.7.1 covers three pages: `/docs` (documentation home), `/docs/button`
(primary pilot) and `/docs/install` (guided install). Every other page keeps the
original layout and is reached through the same shell. M1.7.1.1 fixes the
platform and URL sync and closes technical and editorial items, with the
approved design unchanged. Worked in the worktree `../SolidUI-docs-redesign`,
branch `feat/docs-redesign` from `main` at cffcaa6. As an agreed exception to
one stage per pull request (`docs/DEVELOPMENT_WORKFLOW.md`), M1.7.1 and its
refinement M1.7.1.1 are integrated in a single pull request.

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
they then get their own route (`app/docs/button`, `app/docs/install`) and are
left out of `[slug]`. The search index script reads their section titles and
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
- Props and examples come from the components' sources; every sample on the
  two pages and every playground output (336 per platform) type-checks against
  the packages.

## Incremental migration

1. Add `layout: 'article'` to the page in `docs-nav.ts`.
2. Create `app/docs/<slug>/page.tsx` with `DocsArticle`; move the section out
   of the legacy component file and remove it from the `[slug]` map.
3. Props as `ApiProp[]` (one source for the table and the search index);
   examples as `{ react, native }` strings next to their previews.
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

## Next stages

- M1.7.2 (next, starts after the M1.7.1 pull request is merged and verified in
  production): migrate the component pages in groups (forms, overlays,
  display), then foundations, marketing and patterns, with the steps above.
- Lazy-load the drawer and the TOC menu if the shell's cost matters.
- Retire the demo view switch once no page needs it.
