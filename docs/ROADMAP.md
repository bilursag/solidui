# SolidUI roadmap

Internal planning. Each milestone is reviewed before the next starts. Status as
of December 2026.

| Milestone | Status |
|---|---|
| M0 · Marketing Foundation | Done, in review (PR #49, `feat/marketing`) |
| M1 · Website Redesign | Homepage complete, pending integration (`feat/website-redesign`, after PR #49); M1.7 pending |
| M2 · Charts | Not started |
| M3 · Application Blocks | Not started |
| M4 · Marketing Blocks | Not started |
| M5 · Theme Builder 2.0 | Not started |
| M6 · Templates | Not started |
| M7 · Developer Experience | Not started |
| M8 · React Native Parity | Not started |
| M9 · Stabilization and v1.0 | Not started |

## M0 · Marketing Foundation

The Marketing visual language on top of the core: Geist, an editorial fluid
type scale, small radii, hairlines, the `.sui-marketing` scope and its tokens,
the marketing sections (Hero to Footer), device frames, and interactive block
previews in the docs. See `packages/react/MARKETING_DESIGN.md`.

## M1 · Website Redesign

Turn the public site (`apps/docs`) into a commercial developer product page
that shows SolidUI and its Marketing components at work. Progress and decisions:
`docs/WEBSITE_REDESIGN.md`.

| Stage | Status |
|---|---|
| M1.1 Visual Foundations | Done, visually reviewed |
| M1.2 Hero and Product Presentation | Done, visually reviewed |
| M1.3 Interactive Component Showcase | Done, visually reviewed |
| M1.4 Theme Builder Preview | Done, visually reviewed |
| M1.5 Platform and Developer Experience | Done, visually reviewed |
| M1.6 Quality Assurance and Refinement | Done, reviewed (report: `docs/WEBSITE_QA.md`) |
| M1.6.1 Final polish and Hero performance | Done, reviewed and approved (hero text visible from the first paint, Geist fallback, Encore `noindex`) |
| M1.7 Documentation Redesign | Started: sidebar refinement done and visually reviewed; the rest not started |

The homepage (M1.1–M1.6.1) is complete and committed on `feat/website-redesign`;
it is integrated once PR #49 merges. Open technical items for later stages are
listed in `docs/WEBSITE_QA.md` (Remaining issues; Out of scope, for later
stages).

## M2 · Charts

Chart components on the theme tokens (brand series, light and dark, accessible
data summaries). Until then the site draws presentation-only SVG.

## M3 · Application Blocks

Composed app blocks (dashboards, settings, tables with filters, auth) built
from existing components.

## M4 · Marketing Blocks

More marketing compositions beyond the twelve M0 blocks (pricing comparison,
FAQ, changelog, navbar variants).

## M5 · Theme Builder 2.0

A richer builder: fonts and radii as well as the brand, live previews of
blocks, export for web and native.

## M6 · Templates

Complete starter pages and apps assembled from blocks.

## M7 · Developer Experience

CLI improvements, copyable recipes, better search and API docs, codemods.

## M8 · React Native Parity

Bring the native package level with the web one where it makes sense.

## M9 · Stabilization and v1.0

API freeze, audits (accessibility, performance, visual regression), 1.0 release.
