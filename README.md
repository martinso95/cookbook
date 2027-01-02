# Cookbook

A website for my own recipes: write them, find them, scale them, and follow them while cooking. Phone first, dark theme, sign-in required.

A hobby project, built from scratch in small steps to learn modern web tools. This page explains what exists and why. What is not built yet is in [docs/plan.md](docs/plan.md).

**Status:** live at [cookbook-ms95.vercel.app](https://cookbook-ms95.vercel.app). The database tables exist, but the site does not use them yet.

## How it fits together

| Part | Job |
|---|---|
| GitHub | Keeps the code, and checks every pull request |
| Vercel | Builds the site and runs it |
| Neon | Keeps the recipes in a Postgres database |

A change goes through these steps:

1. Write it on a branch and try it at `localhost:3000`.
2. Open a pull request. GitHub runs the checks and tests, and Vercel makes a preview link, which needs a Vercel login.
3. Merge to `main`. Vercel updates the live site.

Vercel's server code and the database are both in Frankfurt, so they are close to each other (`vercel.json` sets this for Vercel).

## Tools

| Tool | What it does | Why this one |
|---|---|---|
| Next.js, React | Pages and server code in one project | Familiar, and no separate backend is needed |
| TypeScript | Finds type mistakes before the code runs | Strict mode catches the most |
| Tailwind CSS | Styling with small classes in the component | Colors and sizes come from one theme, in `globals.css` |
| shadcn/ui | Buttons and other building blocks, copied into the project | The code is ours to change |
| Base UI | Keyboard and screen reader behavior under shadcn/ui | Hard to get right by hand |
| Neon | Hosts the Postgres database | Free without a card. Supabase's free plan pauses after a week without use |
| Drizzle | Describes tables and writes queries in TypeScript | Small, and migrations are plain SQL. Prisma 8 was brand new and much larger |
| Biome | Checks code rules and formatting | One fast tool. The ESLint setup for Next.js did not support TypeScript 7 |
| Vitest | Tests logic | Fast, and works like Jest |
| Playwright | Tests pages in real browsers, and checks accessibility | Includes Safari's engine, which iPhones use |
| pnpm | Installs packages | Stops code from using packages that are not listed in `package.json` |
| Vercel | Hosting | Free for hobby projects, with a preview for every pull request |

Node and the packages have fixed versions, in `.nvmrc` and `package.json`, so every computer runs the same ones.

## Where code goes

| Folder | Contents |
|---|---|
| `src/app/` | Pages, layout and global styles |
| `src/features/` | One folder per feature, such as `recipes/`, with its tables, logic and tests |
| `src/components/ui/` | Basic building blocks from shadcn/ui |
| `src/components/` | Shared components made from those blocks |
| `src/assets/` | Images used by the code, such as the logo |
| `drizzle/` | Migrations, created by a command |
| `e2e/` | Browser tests |

Code used by one feature stays in that feature's folder, also its tables and fixed lists. A change to recipes is then mostly made in one place. Only code that several features share goes outside.

## Database

### Tables

A `recipe` has an owner, and only its title is required. Everything else belongs to a recipe and is deleted with it:

- `ingredient`: one row per ingredient, in order
- `step`: one row per step, in order
- `recipe_tag`: one row per tag

Categories, cuisines, tags and units are fixed lists in `recipe-options.ts`. They are in the code, not in tables, because only a developer changes them. The database gets its rules from the same lists and rejects other values. Changing a list therefore needs a migration.

### Two copies

Neon calls these branches. They share nothing after they are created.

| Branch | Recipes | Used for |
|---|---|---|
| `development` | Made up | Your computer and previews |
| `production` | Real | The live site |

### Changing a table

The tables are described in `schema.ts` files. A migration is a small SQL file that changes the real tables to match.

1. Edit `schema.ts`, then run `pnpm db:generate` and read the new file in `drizzle/`.
2. Run `pnpm db:migrate` to change `development`, and try it.
3. After the merge, back up and run `pnpm db:migrate:production`.

### Addresses

A database address contains a password, so it is never in git. `.env.example` explains how to get one. `.env.local` holds the one for `development`. `.env.database-production` holds the one for `production`, and only the command in step 3 reads it.

Migrations need a direct address (`DATABASE_URL_UNPOOLED`). Neon also has a pooled one, which shares a few connections between many short requests. Both lead to the same database.

### Free plan limits

1 GB of data, 5 GB of traffic a month, and 6 hours of history to restore from. Above the traffic limit the database stops until the next month, but nothing is billed. It sleeps after 5 minutes without use, so the first request after that is slightly slower. [Neon's plans](https://neon.com/docs/introduction/plans)

## Run it locally

You need [nvm](https://github.com/nvm-sh/nvm) and [pnpm](https://pnpm.io/installation).

```bash
nvm install      # Node version from .nvmrc
pnpm install
pnpm dev         # http://localhost:3000
```

| Command | What it does |
|---|---|
| `pnpm lint` | Checks code rules and formatting |
| `pnpm format` | Fixes formatting and simple problems |
| `pnpm typecheck` | Checks types |
| `pnpm test` | Tests logic |
| `pnpm build` | Builds the production version |
| `pnpm test:e2e` | Tests pages in real browsers; run `pnpm build` first |
| `pnpm db:generate` | Creates a migration after a change to the tables |
| `pnpm db:migrate` | Applies new migrations to `development` |
| `pnpm db:migrate:production` | Applies them to `production` |

Before the first `pnpm test:e2e`, run `pnpm exec playwright install chromium webkit`.
