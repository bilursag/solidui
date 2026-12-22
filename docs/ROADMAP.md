# SolidUI roadmap

Internal planning. Each stage is reviewed, then closed with its own pull
request before the next starts (`docs/DEVELOPMENT_WORKFLOW.md`). Status as of
December 2026.

| Milestone | Status |
|---|---|
| M0 · Marketing Foundation | Done, merged (PR #49) |
| M1 · Website Redesign | Homepage done and in production (PR #50); M1.7 in progress (M1.7.1 and M1.7.1.1 merged, PR #51; M1.7.2 reviewed and approved, pending integration; next: M1.7.2.1) |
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
| M1.7 Documentation Redesign | In progress: sidebar refinement done and visually reviewed |
| M1.7.1 Visual direction and three pilot pages | Done, merged with M1.7.1.1 (PR #51, e1bd2e4) and in production ( `/docs`, `/docs/button`, `/docs/install`: the base for the catalog migration; notes: `docs/DOCUMENTATION_REDESIGN.md`) |
| M1.7.1.1 Documentation pilot refinement | Done, merged (PR #51) and in production (platform and URL sync fixed, Geist Mono for code, search index loaded on demand, search results with platform context, editorial accuracy) |
| M1.7.2 Documentation migration: form components | Reviewed and approved (independent review, two corrections applied and approved), pending integration (`/docs/input`, `/docs/field`, `/docs/textarea`, `/docs/checkbox`, `/docs/radio-group`, `/docs/switch` on the Button layout, with a shared playground frame; branch `feat/docs-form-components`) |
| M1.7.2.1 | Next, after M1.7.2 is merged; scope set in its own brief. Then the rest of the catalog in groups, foundations, marketing and patterns |

The homepage (M1.1–M1.6.1) is merged (PR #50) and in production. The
documentation redesign is tracked in `docs/DOCUMENTATION_REDESIGN.md`. Open technical items for later stages are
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
