# Cookbook

A website for my own recipes: write them, find them, scale them, and follow them while cooking. Phone first, dark theme, sign-in required.

A hobby project, built from scratch in small steps to learn modern web tools.

## Status

The project setup is in place: one simple page, design colors, tests and automatic checks. No recipes yet.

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

In use: Next.js, TypeScript, Tailwind CSS and shadcn/ui. Planned: Neon (Postgres and photo storage), Drizzle and Better Auth, hosted on Vercel.

## Documentation

- [Plan](docs/plan.md): goal, stack, deliveries and technical rules
- [Data model](docs/data-model.md): tables and predefined lists
- [Design](docs/design.md): colors and behavior
- [Decisions](docs/decisions.md): what was chosen and why
- [AGENTS.md](AGENTS.md): working rules for AI coding agents
