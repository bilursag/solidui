# SolidUI development workflow

The single source of truth for how work on SolidUI is carried out, by people
and by coding agents. `AGENTS.md` and `CLAUDE.md` point here; change the rules
in this file only.

A **stage** is a milestone or submilestone of `docs/ROADMAP.md` (M1.7.1,
M1.7.1.1, …). Every stage that is implemented and approved is closed with its
own commits and its own pull request before the next one starts.

## Flow

Implementation → Testing → Independent review → Commit → Push → Pull request →
CI → Final review → Merge → Production verification.

1. **Implementation.** On the stage's own branch, inside the stage's scope.
2. **Testing.** Run the checks below and the stage's own functional checks.
3. **Independent review.** A review by someone (or an agent) who did not write
   the change, before the PR is opened. Its corrections land on the same
   stage's branch.
4. **Commit.** Small, coherent Conventional Commits.
5. **Push and pull request** against `main`, described as below.
6. **CI.** The GitHub Actions run (build, test, typecheck, pack) and the Vercel
   Preview must pass; open the preview and check the pages the stage touches.
7. **Final review** of the PR as a whole. Fixes go into the same PR.
8. **Merge**, Squash and merge by default, only with explicit authorization.
9. **Production verification** after the merge: the deployed site shows the
   stage and nothing else regressed.

Do not start the next stage until the previous one is merged and verified.

## Branches and worktrees

- One stage per branch and per pull request. Do not pile several stages up
  without integrating them. An exception (for example, a refinement stage that
  only polishes the stage before it) is agreed explicitly and recorded in the PR.
- Create the branch from an up-to-date `origin/main`
  (`git fetch origin && git switch -c <branch> origin/main`).
- Descriptive branch names with a Conventional type prefix:
  `feat/docs-redesign`, `fix/search-platform-context`, `docs/workflow`.
- Parallel work lives in its own worktree (`../SolidUI-<topic>`). Never modify
  another worktree from the one you are working in.
- Never delete a branch or a worktree that has uncommitted or unpushed changes.

## Commits

- [Conventional Commits](https://www.conventionalcommits.org/):
  `type(scope): summary`, for example `feat(docs): …`, `fix(react): …`,
  `perf(docs): …`, `test(docs): …`, `docs: …`, `chore: …`.
- Small and coherent: one reason per commit, grouped by the real dependencies
  of the code. No artificial or incomplete commits.
- Every commit compiles (build and typecheck pass at that commit).
- Only files inside the stage's scope. Leave unrelated changes alone.

## Checks before a pull request

From the repository root:

```sh
npm run build        # tokens, react, native
npm run typecheck    # every workspace
npm test             # tokens, native, docs
npm run build -w docs   # production build of the site (apps/docs)
git diff --check     # whitespace errors
```

Add the stage's relevant checks: browser checks of the pages it touches,
responsive widths, light and dark, accessibility (axe), performance where the
stage changes what is loaded. The number of tests must not drop without a reason
recorded in the PR.

`npm run build -w docs` writes `apps/docs/.next`. If a dev server is running
from the same worktree, build in a copy instead.

## Documentation

Each stage updates, in the same PR:

- `docs/ROADMAP.md`: the stage's status and the next stage;
- the stage's working notes (`docs/WEBSITE_REDESIGN.md`,
  `docs/DOCUMENTATION_REDESIGN.md`, `packages/react/MARKETING_DESIGN.md`, …);
- the user-facing docs and READMEs it affects.

## Pull requests

- Title in Conventional Commits form; it becomes the squashed commit.
- The description names the stage identifier(s) and covers: objectives,
  changes, architecture, performance, accessibility, tests, known limitations,
  screenshots when possible, and next stages.
- Wait for CI and the Vercel Preview to finish, and report their state.

## Needs explicit authorization

Never without the owner's explicit go-ahead for that action:

- merging a pull request;
- publishing packages to npm (`npm run release`, `changeset publish`);
- changing package versions (`changeset version`, editing `version` fields);
- manual deploys;
- deleting branches or worktrees.

The three packages (`tokens`, `react`, `native`) are versioned together through
Changesets (`fixed`). A stage that changes a package adds a changeset; it does
not bump versions.
