# AGENTS.md

Instructions for coding agents working on SolidUI.

## Workflow

Follow `docs/DEVELOPMENT_WORKFLOW.md`, the single source of truth for how work
is done here: one stage per branch and pull request, Conventional Commits,
checks before every PR, independent review, and the actions that need explicit
authorization (merge, npm publish, version changes, manual deploys, deleting
branches or worktrees).

## Repository

- npm workspaces: `packages/tokens`, `packages/react`, `packages/native`,
  `apps/docs` (the public site, Next.js) and `apps/playground` (Expo).
- Root scripts: `npm run build`, `npm run typecheck`, `npm test`; the site:
  `npm run build -w docs`.
- Planning: `docs/ROADMAP.md`, with working notes per milestone in `docs/`.
  Read the notes of the stage you are working on first.
