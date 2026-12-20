# Website QA (M1.6, M1.6.1)

Quality report for the redesigned homepage (`apps/docs`, branch
`feat/website-redesign`). Decisions and history: `docs/WEBSITE_REDESIGN.md`.
Status: M1.6 and M1.6.1 reviewed and approved. The homepage is complete and
pending integration (after PR #49).

Automated checks are evidence, not certification: they cover what tools can
detect. Nothing here claims WCAG conformance for the whole interface.

## M1.6.1 · Hero performance and final polish

A bounded pass after M1.6's approval: the Hero's text no longer enters with an
animation, and the fictional Encore page leaves search results. No visual
change to the approved composition; the library is untouched.

### Changes

| File | Change |
|---|---|
| `apps/docs/src/components/home/home-hero.tsx` | `HeroContent` gets `animate-none!`. The announcement, title, lead, actions and install command are visible from the first paint; `HeroVisual` (the demo) keeps its `mk-rise` entrance. |
| `apps/docs/src/app/globals.css` | A metric-matched fallback for Geist (`"Geist Fallback"`: Arial with `size-adjust` and ascent/descent overrides, three weight bands), inserted after Geist in the site's `--sui-font-marketing`. |
| `apps/docs/src/app/examples/landing/page.tsx` | `robots: { index: false, follow: true }`. |

**Why `!important`.** `HeroContent` merges classes with `cn` (tailwind-merge
3.7). tailwind-merge doesn't know `animate-mk-rise` (it isn't in the theme
`cn` extends), so it keeps both classes: the element carries
`animate-mk-rise … animate-none!`. A plain `animate-none` would win only
because Tailwind happens to emit `.animate-none` after `.animate-mk-rise`
(same specificity, sorted by name). Verified in the production CSS:
`.animate-mk-rise{animation:var(--animate-mk-rise)}` then
`.animate-none\!{animation:none!important}`; the computed `animation-name` of
`[data-slot=hero-content]` is `none` on the first frame. The library's
default (and every other `HeroContent`, e.g. Encore's) still rises in.

**Why the fallback font.** With the text visible, the hero exposed a shift the
fade had hidden: on a throttled phone Geist (preloaded) arrives about 60 ms
after first paint (1,940 vs 2,004 ms with Lighthouse's DevTools profile), so
the first frame is set in the system font and the swap moved the announcement,
the title and the lead. Lighthouse counted CLS 0.009 (0 in M1.6 only because
the text was at opacity 0; M1.6's reduced-motion run already showed the same
0.009). The fallback keeps every hero line within 2.4 px of its Geist position
at 360, 375, 390, 412, 768, 1280 and 1440 px (the previous stack: up to 36 px),
under Chromium's 3 px layout-shift threshold. Widths were measured in the
browser on the site's own strings per weight (400, 500, 600 vs Arial and Arial
Bold); the 400 band was tuned to the lead's line breaks (103.5 %: 28 of 31
widths from 340 to 460 px keep the same breaks; 352, 364 and 460 px wrap one
line differently). Ascent 100.5 % and descent 29.5 % are Geist's (the values
`next/font` uses). Arial exists on macOS, iOS and Windows; where it doesn't
(most Android and Linux), the stack continues as before.

### A/B in production

`next build` + `next start`: A = M1.6 (a copy of its build output, port 3301),
B = M1.6.1 (port 3302), served at the same time. Lighthouse 12.8.2, Chromium
141 headless shell, Apple M5; cold cache, no reduced motion; 5 runs per variant
and profile, interleaved (A B, B A, …); medians. Localhost: TTFB is not a
deployment's.

| Profile | | Perf | FCP | LCP | LCP element | CLS | TBT | Speed Index | JS |
|---|---|---|---|---|---|---|---|---|---|
| Mobile, DevTools throttling | A | 92 | 2,003 ms | 3,144 ms | lead (`p[data-slot=hero-description]`) | 0 | 2 ms | 2,116 ms | 370.2 kB |
| | **B** | **98** | 1,995 ms | **1,995 ms** | lead | **0** | 4 ms | 2,074 ms | 370.2 kB |
| Mobile, simulated (default) | A | — * | 1,205 ms | — * | none (5 of 5 runs: no LCP) | 0 | — | 1,205 ms | 370.2 kB |
| | **B** | **91** | 1,205 ms | 3,458 ms † | lead (5 of 5) | 0 | 5 ms | 1,205 ms | 370.2 kB |
| Desktop (simulated) | A | 99 | 325 ms | 822 ms | a navigation link | 0 | 0 | 325 ms | 376.5 kB |
| | **B** | **99** | 325 ms | 823 ms ‡ | the title (`h1 > span`) | 0 | 0 | 325 ms | 376.5 kB |

Mobile = Moto G Power emulation (412 × 823); DevTools profile 562.5 ms RTT,
1.47 Mbps, 4× CPU; simulated 150 ms RTT, 1.6 Mbps, 4× CPU. JS = all script
transfer Lighthouse records, including route chunks prefetched after load; the
initial JS is unchanged at 284.5 kB (19 requests). Total transfer +0.2 kB (the
fallback faces, CSS). Next's report: `/` 20.3 kB, First Load 279 kB, unchanged.

\* Lighthouse gives no Performance score without an LCP. In a first series of 5
(before the fallback font was added), A had an LCP in 2 of 5 simulated runs
(3.8–4.0 s, Perf 87–89).
† Lantern (the simulation) puts every request that started before the observed
LCP on the LCP's path. On localhost the text paints at 56 ms, after all 26
requests had started (505 kB: 19 scripts, 5 fonts, HTML, CSS), so it charges
the whole page's transfer at 1.6 Mbps to the text. The DevTools run, which
loads under real throttling, paints the lead at FCP.
‡ Desktop LCP is bimodal in both variants (≈ 728 or ≈ 824 ms, Lantern's
quantization); both medians land on the upper mode.

Without the fallback font (an intermediate B, same protocol): mobile DevTools
Perf 98, LCP 2,003 ms, **CLS 0.009**; the fallback took CLS to 0 with no other
change.

**Against the targets.** Mobile LCP under 2.5 s: yes with DevTools throttling
(1,995 ms); no in the simulated profile (3,458 ms, see †). CLS 0: yes, every
run and profile. Mobile Performance ≥ 92: 98 (DevTools), 91 (simulated, up from
no score). Desktop ≥ 98: 99. Bundle: no JavaScript change.

**What a visitor sees.** On the throttled phone the hero's text appears with
the first paint instead of fading in over the next ~250–500 ms; the gain in the
metric (≈ 1.15 s) is larger than the visible one because Chromium reports LCP
for faded-in text late. For the first ~50–100 ms the text can be in the
fallback; Geist replaces it in place.

### First render, animations, hydration

Script on B, both site schemes, 375 × 812, 390 × 844, 768 × 1024, 1280 × 720,
1440 × 900, 1920 × 1080, 3440 × 1440, plus reduced motion at 390 and 1440
(18 cases, 18 pass): on the first animation frame the title, lead and Get
started have opacity 1 and `hero-content` has no animation; `hero-visual` runs
`mk-rise` (opacity 0 → 1) and is fully visible after it; with reduced motion no
animation runs at all; LCP is the title (from 768 px) or the lead (phones) at
FCP; no console errors, no hydration warnings, no horizontal overflow. The
same script on A reports `mk-rise` on `hero-content` and no LCP at 375 px.

Screens A vs B after settling, 14 captures (7 sizes × 2 schemes): 12
pixel-identical, 6 pixels of anti-aliasing in the action row at 1440 × 900.

### SEO · Encore

`/examples/landing` serves `<meta name="robots" content="noindex, follow"/>`;
it was already outside the sitemap (67 URLs, none under `/examples`), and
`robots.txt` still allows everything, which crawlers need in order to read the
tag. Still public and linked: Marketing docs card and the "Landing page"
section of Patterns, which the footer's Examples link opens. `/`, `/docs`,
`/docs/button`, `/theme` carry no robots meta (indexable); `/examples/blocks/*`
keep `noindex`.

### Regression and project checks (M1.6.1)

Against B in production: M1.3 showcase 31 / 31; M1.4 theme preview 145 / 145
light and dark; M1.5 platform, CTA, footer 92 / 92 light and dark; M1.6
package manager and anchors 83 / 83; dialogs 17 / 17; keyboard 22 / 24 (the
same two expected showcase-order cases); docs sidebar 61 / 61; axe on the
homepage: only the library Calendar contrast and the modal-menu
`aria-hidden-focus`, as in M1.6.

`npm run build` (62 contrast checks), `npm run typecheck`, `npm test`
(23 + 29 + 14), docs production build (77 pages), `git diff --check`: all pass.
No dependency added; lockfile and library unchanged.

## Issues corrected

| # | Issue | Fix |
|---|---|---|
| 1 | Package manager: the Hero and the final CTA kept separate state over the same `localStorage` key, so changing one left the other stale until a reload. | One external store (`lib/package-manager.ts`) read through `useSyncExternalStore` in `code.tsx`: every mounted install command updates at once, other tabs follow through the `storage` event, the server and hydration render `npm` then the stored choice (no mismatch), storage that is missing or throws still applies the choice to the page, stored values are validated (the old `in` check accepted `"toString"`). Key `solidui-pm` kept. |
| 2 | Anchors landed under the sticky bars: on mobile `/docs/install#…` headings sat 24 px under the 168 px header + docs bar (scroll margin was 144 px); prop rows (`#button-prop-…`) 125 px under, since Chromium ignores `scroll-margin` on table rows. | One rule on the scroller in `globals.css`: `scroll-padding-top: calc(var(--site-header-h) + var(--docs-bar-h) + var(--anchor-gap))`. `--docs-bar-h` has first-paint values per bar variant (`[data-docs-bar]`, below and above 1024 px) and the docs shell replaces it with the measured height (ResizeObserver), removing it when leaving the docs. The per-target `scroll-mt-*` classes are gone. |
| 3 | At 1280 × 720 only 177 px of the dashboard showed in the first screen. | `lg-short` variant (≥ 1024 px wide, ≤ 800 px tall): Hero top padding 48 → 24 px and 24 px less above the demo. 225 px visible at 1280 × 720 (+48), 273 px at 1366 × 768; taller screens unchanged; type unchanged. |
| 4 | Team tile: "You · maya@…" was cut at every desktop width. | "(you)" sits by the name where the tile has room at the desktop type size; phones keep the previous layout. Emails get `title`; the full text stays in the accessibility tree and in Copy email. |
| 5 | Contrast below 4.5:1 in docs-app code: chart axis captions (3.5:1 light, 4.3:1 dark), "Select a swatch to copy it" (same), line numbers on highlighted code rows (4.1:1). | `ink-2` instead of `ink-3` for those. |
| 6 | Header search: `aria-label="Search the docs"` did not contain the visible "Search…" (WCAG 2.5.3). | Named by its content: "Search…" where shown, "Search the docs" read only on small screens; the ⌘K hint is `aria-hidden` (the shortcut is in `aria-keyshortcuts`). |
| 7 | Search palette: closing it (Escape, outside click) dropped focus on `<body>`; Radix returns focus to a Dialog `Trigger` and `CommandDialog` has none. Pre-existing. | `docs-search.tsx` remembers the focused element on open and restores it on close. |
| 8 | Footer credit link distinguished by color only (2.2:1 against the text in dark). | Always underlined, with the theme palette's quiet decoration. |
| 9 | Showcase FileUpload: `aria-label="Images"` landed on a role-less `div` (ignored by assistive tech). | `role="group"` on it, so the group is named. |
| 10 | Geist (the hero's title, lead and navigation) was only requested after the CSS was parsed; the hero swapped fonts ~760 ms after first paint on a throttled phone. | Preloaded on the homepage only (`app/page.tsx`, same hashed file as the CSS). Request starts at 170 ms instead of 1,048 ms; ready before FCP. |
| 11 | Metadata still described the old positioning ("Soft, pill-shaped components…"). | `site.tagline` "One design system for React and React Native." and a 156-character description naming React, React Native, accessible UI components, design tokens and themes from one brand color (contrast-checked). The social card's headline reads the tagline. |

## Reviewed, kept

- **Brand default.** Graphite, Blue and Emerald compared at 1440 × 900 in both
  schemes. Blue and Emerald only tint small accents (badge, counts, chart
  line, phone card); the swatch row already signals re-branding, and graphite
  is the site's own brand. Graphite stays.
- **Code example height.** Switching examples changes the section by up to
  273 px (Buttons → Loading state). The tabs and the panel's top do not move;
  the shift is below the control and user-initiated (not counted in CLS).
  Reserving the tallest height would show up to 12 empty lines in the short
  example. Kept; sources unchanged (verified TSX).
- **Syntax colors** on the graphite panel: 6.6–11.4:1; comments 4.1–4.6:1 but
  no example has comments.
- **Section rhythm.** Containers align (80 px inset at 1440, headings at x = 120),
  buttons are 44 px (48 px on phones) with 8 px radius everywhere. On phones the
  tone bands (theme preview, CTA) use the library's 64 px padding and canvas
  sections 80 px; left as is (P3).
- **Prefetching.** Links in view prefetch `/docs`, `/docs/install`, `/theme`,
  `/docs/time-picker`, `/docs/marketing` after load (desktop ~92 kB JS + 23 kB
  RSC). Off the critical path and they make the primary CTAs instant. Kept.

## Responsive matrix

Chromium 141, light and dark, after expanding the mobile showcase. Production
build and dev server both.

| Viewport | Overflow | Off-screen | Content max / centered | Footer | Console errors |
|---|---|---|---|---|---|
| 320 × 568, 375 × 812, 390 × 844, 430 × 932 | 0 | none | full width | stacked | 0 |
| 639 / 640, 767 / 768 | 0 | none | full width | 3 columns from 640 | 0 |
| 1023 / 1024 × 768, 1279 / 1280 × 720 | 0 | none | full width | 3 columns | 0 |
| 1366 × 768, 1440 × 900, 1920 × 1080 | 0 | none | 1280 px, centered | 3 columns | 0 |
| 2560 × 1440, 3440 × 1440 (ultrawide) | 0 | none | 1280 px, centered | 3 columns | 0 |
| 640 × 360, 720 × 450 (200 % zoom of 1280 × 720, 1440 × 900) | 0 | none | full width | 3 columns | 0 |

All 44 menus, selects and popovers in the showcase and hero open fully inside
the viewport and unclipped at 320, 390, 768, 1024 and 1440. Text cut with an
ellipsis: from 1024 px none; on phones the team emails (see above) and, at
320 px only, the install command's package name (copied and announced whole).

Touch targets (2.5.8): every control is ≥ 24 × 24 px or meets an exception:
20 px checkboxes and radios have their labels as target, swatches are 32 px
apart, "Use two samples" and the component-name links are inline text.

## Accessibility

Tools: axe-core 4.14 (WCAG 2.0–2.2 A/AA tags plus best practices) on the
homepage at 1440 and 390 in both schemes, with the package-manager menu open,
the mobile navigation open, on each code example, and with custom brand colors
`#FFFFFF`, `#FAFAF0`, `#000000`, `#0A0A12`, `#FFEB3B`, `#00FFFF`; plus `/docs`,
`/docs/install`, `/docs/button`, `/theme`, `/examples/landing`. Manual-style
scripted checks for keyboard, focus and dialogs.

Homepage after the fixes:

- axe: one remaining rule, `color-contrast` on the library **Calendar** (weekday
  headers and outside days in `ink-3`, 3.5:1 light, 4.3:1 dark). Library-owned.
- Custom brand colors, including very light and very dark ones, add no
  violation: the demo's on-brand pairs are generated and checked.
- With a modal menu open, axe reports `aria-hidden-focus`: Radix hides the
  page from assistive tech while focus is held in the menu. Expected pattern.
- Keyboard: skip link first and targets `#main`; 144 Tab stops on desktop, 95 on
  a phone, each with a visible ring and scrolled into view; order follows the
  layout (the showcase goes tile by tile). One `h1`, no skipped levels.
- Dialogs: mobile navigation and search trap focus, close with Escape and give
  focus back; following a drawer link closes it. Package-manager menu: arrows,
  Enter, focus back on its trigger. Copy actions announce through `role=status`.
- Hex field: an invalid value sets `aria-invalid` and is described by its error.
- Reduced motion: no running animation on load.

Lighthouse Accessibility: 97 (the Calendar contrast above).

## Performance

M1.6 measurements, kept for the record; the Hero entrance they describe was
removed in M1.6.1 (A/B above).

Production build (`next build`, `next start` on a separate port, gzip as Next
serves it; a CDN would add Brotli), Lighthouse 12.8.2, Chromium 141 headless,
Apple M5, macOS 27. Lab data on localhost, not field data: TTFB (3 ms) is not
representative of a deployment. Medians of 3 runs.

| | Perf | FCP | LCP | TBT | CLS | Speed Index | Main thread |
|---|---|---|---|---|---|---|---|
| Desktop, before (simulated) | 100 | 407 ms | 732 ms * | 0 | 0 | 407 ms | 177 ms |
| Desktop, after (simulated) | 99 | 326 ms | 824 ms * | 0 | 0 | 326 ms | 168 ms |
| Mobile, before (simulated) | — † | 1,657 ms | — † | — | 0 | 1,657 ms | 649 ms |
| Mobile, after (simulated) | — † | 1,205 ms | — † | — | 0 | 1,205 ms | 593 ms |
| Mobile, after (DevTools throttling) | 92 | 2,006 ms | 3,135 ms | 1 ms | 0 | 2,118 ms | 2.0 s |
| Mobile, after, reduced motion (DevTools) | 98 | 2,011 ms | 2,011 ms | 2 ms | 0.009 | 2,027 ms | 2.0 s |

Best Practices 100 and SEO 100 in every run.

\* The Hero content enters with the library's `mk-rise` (from opacity 0), so
Chromium does not count the hero text; desktop LCP lands on a navigation link.
† Simulated mobile runs mostly fail with "no LCP" for the same reason (1 of 3
before: 4.28 s). With motion reduced, LCP is the hero text: 3.46 s simulated,
2.0 s with DevTools throttling. The entrance costs about 1.1 s of mobile LCP.

Mobile = Moto G Power emulation, 150 ms RTT, 1.6 Mbps, 4× CPU. Desktop =
Lighthouse desktop preset (40 ms RTT, 10 Mbps, no CPU slowdown).

Font timing (throttled phone, 5 cold runs, median): Geist requested 1,048 →
170 ms, ready 1,935 → 1,140 ms; FCP unchanged (1,172 ms). The hero no longer
swaps fonts after first paint with that profile; with Lighthouse's slower
DevTools profile Geist can still land just after it, which M1.6.1's fallback
font absorbs.

## Bundle and network

Cold navigation, cache disabled, transfer size (`encodedDataLength`, gzip):

| | Desktop | Mobile |
|---|---|---|
| HTML | 44 kB | 44 kB |
| CSS (1 file) | 25.3 kB | 25.3 kB |
| Fonts (Open Runde 400/500/600, Montserrat, Geist) | 151.6 kB | 151.6 kB |
| Initial JS (19 requests) | 284.5 kB | 284.5 kB |
| After load: prefetched route JS | 92.0 kB (6) | 85.8 kB (5) |
| After load: prefetched RSC payloads | 23.2 kB (5) | 16.2 kB (3) |

Next's report: `/` 20.3 kB, First Load 279 kB (M1.5: 21.3 / 277 kB; M1.4:
19.9 / 249 kB). The manifest estimate (page + layout chunks, gzip) was 274.0 kB;
the browser's 284.5 kB adds the webpack runtime and framework chunks counted
once. M1.6 adds no JavaScript dependency; the store replaces two copies of
local state.

Opportunities not taken: Lighthouse lists 58 KiB of unused JS (the core
components the demos need on hydration) and 11 KiB of legacy JS (Next's
default targets). Deferring hydration of the below-the-fold demos would need a
new loading pattern for TBT that is already 0–4 ms; not justified now.

## SEO

- Title "SolidUI — One design system for React and React Native." (55 chars),
  description 156 chars, canonical `https://solidui.fmnzs.dev`, Open Graph and
  Twitter cards with the generated 1200 × 630 image, favicon (ICO and SVG) and
  Apple touch icon, `robots.txt` (allow all, sitemap), `sitemap.xml` (67 URLs:
  home, docs, every docs page, theme builder).
- Structured data (layout): `WebSite` and `SoftwareSourceCode` (repository,
  languages, platforms, MIT, author); accurate, no ratings or popularity.
- `/examples/blocks/*` are `noindex` (intentional). `/examples/landing` (the
  fictional Encore page) is `noindex, follow` since M1.6.1, and not in the
  sitemap.
- One `h1`, ordered headings, internal links in the navigation and footer.

## Regression results

In the repository (`npm test` runs them): `apps/docs/test/package-manager.test.mjs`
(10 tests: key, validation, sync, storage failures, other tabs, late
subscribers) and `apps/docs/test/anchors.test.mjs` (4 tests: the offset rule,
first-paint heights per bar variant, header height, no stray scroll margins).

Browser suites (Playwright scripts kept outside the repository; Playwright is
not a project dependency), all passing on the final state:

| Suite | Result |
|---|---|
| M1.6: package manager (both directions, copy, React Native, refresh, routes, tabs, bad or blocked storage) and anchors (375–1280: client navigation, refresh, back and forward, both platforms, hash links, prop rows, search) | 83 / 83 (dev and production) |
| M1.6: dialogs, focus restoration, hex field errors | 17 / 17 |
| M1.6: keyboard, headings, skip link, reduced motion | 22 / 24 (the 2 are the showcase's tile-by-tile order, expected) |
| M1.3 showcase interactions | 31 / 31 |
| M1.4 theme preview | 145 / 145 light, 145 / 145 dark |
| M1.5 platform, features, CTA, footer | 92 / 92 light, 92 / 92 dark |
| Docs sidebar (M1.7) | 61 / 61 |
| One footer per route (docs, theme: site footer; Encore: its own) | pass |

Project scripts: `npm run build` (62 contrast checks), `npm run typecheck`,
`npm test` (23 + 29 + 14), docs production build (77 pages), package dry run,
`git diff --check`: all pass. No lint script is configured.

## Remaining issues

| Priority | Issue |
|---|---|
| P0 | None. |
| P1 | PR #49 (`feat/marketing`, head a30fc83) must merge first; this branch sits on it. PRs are squash-merged, so afterwards move it with `git rebase --onto origin/main a30fc83`. |
| P2 | Simulated mobile Lighthouse (the default profile): Perf 91, LCP 3.46 s, a Lantern estimate that charges every request started before the text paint to it (see "A/B in production"). Lowering it means less JS or fonts before load (deferring the demos' hydration, fewer font files), not the hero. |
| P2 | Calendar contrast (library), keyboard access to code blocks, `main` on `/theme`, permanent E2E tests: documented for later stages (below). |
| P3 | Geist fallback is Arial: where Arial is missing (most Android, Linux) the first frame on a slow connection still uses the system font and the swap can shift the hero text slightly. A second fallback (e.g. Roboto) would need its own measurements on a device that has it. |
| P3 | Open Runde 400 is not preloaded (discovered after the CSS, ~1 s after the others on a throttled phone); it affects the demos, below the hero text. |
| P3 | Install command's package name cut at 320 px (full text copied and announced). |
| P3 | Team emails cut on phones (full text in title, accessibility tree, Copy email). |
| P3 | Code example switch changes the section height by up to 273 px. |
| P3 | Phone section padding 64 px (tone bands) vs 80 px (canvas sections). |
| P3 | The library `Section` has `scroll-mt-20`; a Section used as an anchor target would add it to the scroller's offset (no such anchor today). |
| P3 | 58 KiB unused and 11 KiB legacy JS reported by Lighthouse. |

Resolved in M1.6.1: the Hero entrance (was P2: the text no longer starts at
opacity 0) and Encore's indexing (was P3: `noindex, follow`).

## Out of scope, for later stages

Documented during M1.6.1 and deliberately not changed in it:

| Item | Where | Note |
|---|---|---|
| Calendar contrast | Library (`packages/react`) | Weekday headers and outside days in `ink-3`: 3.5:1 light, 4.3:1 dark. The only axe failure left on the homepage. A library change, with its own changeset. |
| Keyboard access to code blocks | Docs `CodeBlock`, `/theme` code | Scrollable `<pre>` is not focusable (WCAG 2.1.1); the homepage's platform code already is (`tabIndex`, visible ring). M1.7. |
| `main` landmark on `/theme` | `/theme` | No `main`; also one badge sample at 3.5:1 and a heading-order note. M1.7. |
| Permanent E2E tests | Repository, CI | The browser suites (showcase, theme preview, platform, package manager, anchors, dialogs, keyboard, sidebar, first render) run from scratch scripts. Adopting Playwright as a dev dependency (a lockfile change) would keep them in CI. |

## Recommended follow-up

1. Merge PR #49, move `feat/website-redesign` onto `main`
   (`git rebase --onto origin/main a30fc83`), open its PR.
2. In M1.7: focusable code blocks, `main` on `/theme`; Calendar contrast in the
   library.
3. Consider Playwright as a dev dependency for the browser suites.
