# Cookbook

A website for my own recipes: write them, find them, scale them, and follow them while cooking. Phone first, dark theme, sign-in required.

A hobby project, built from scratch in small steps to learn modern web tools.

## Status

Live at [cookbook-ms95.vercel.app](https://cookbook-ms95.vercel.app). No recipes yet.

## Run it locally

You need [nvm](https://github.com/nvm-sh/nvm) and [pnpm](https://pnpm.io/installation).

```bash
nvm install      # Node version from .nvmrc
pnpm install
pnpm dev         # http://localhost:3000
```

| Command | What it does |
|---|---|
| `pnpm lint` | Checks code rules and formatting (Biome) |
| `pnpm format` | Fixes formatting and simple problems |
| `pnpm typecheck` | Checks types (TypeScript) |
| `pnpm test` | Tests logic (Vitest) |
| `pnpm build` | Builds the production version |
| `pnpm test:e2e` | Tests pages in real browsers (Playwright); run `pnpm build` first |

Before the first `pnpm test:e2e`, run `pnpm exec playwright install chromium webkit`.

Every pull request runs all of these on GitHub.

## Deployment

Vercel builds and hosts the site. `vercel.json` makes server code run in Frankfurt.

- **Pull request:** gets its own preview link, which needs a Vercel login.
- **Merge to `main`:** updates the live site.

## Structure

| Folder | Contents |
|---|---|
| `src/app/` | Pages, layout and global styles |
| `src/assets/` | Images used by the code, such as the logo |
| `src/components/ui/` | Basic building blocks, such as buttons (from shadcn/ui) |
| `src/components/` | Cookbook's own shared components, made from those blocks |
| `src/features/` | Code for one feature, with its tests next to it |
| `e2e/` | Browser tests |

## Stack

| Need | Choice | Why |
|---|---|---|
| App | Next.js, React, TypeScript | One codebase for pages and server code |
| Styling | Tailwind CSS, shadcn/ui on Base UI | Accessible components whose code we own |
| Lint and format | Biome | One tool; the ESLint setup for Next.js does not support TypeScript 7 yet |
| Tests | Vitest, Playwright | Fast logic tests, and real browsers including Safari's engine |
| Packages | pnpm | Strict about undeclared packages |
| Hosting | Vercel | Free for hobby projects, with a preview for every pull request |

Planned: Neon (database and photos), Drizzle and Better Auth.

What is not built yet is described in [docs/](docs/plan.md).
