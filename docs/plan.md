# Plan

## Goal
A website for the owner's own recipes (only allowed people can sign in): add, view, edit, delete, search, browse, and follow them while cooking. Mostly used on a phone, sometimes desktop. US English, metric units. Must fit 100 to 1,000 recipes and still work after months without visits. Maybe more users later.
The owner is a frontend-focused full-stack engineer (Next.js, React) who wants to learn and understand every part. Built from scratch, bit by bit.

## Stack
| Need | Choice | Why |
|---|---|---|
| App | Next.js App Router, React, TypeScript | Owner's strength; one codebase |
| UI | Tailwind CSS, shadcn/ui | Component source lives in the repo |
| Database | Neon Postgres (Frankfurt) | Free, no card, scales to zero, no inactivity pause |
| DB access | Drizzle ORM | Typed, close to SQL |
| Auth | Better Auth, email + password | Library in the app; users in own database |
| Photos | Neon Object Storage | Free 5 GB, same provider |
| Search | Postgres full-text + pg_trgm | Same database, typo tolerant |
| Validation | Zod | |
| Language | TypeScript 7, strict | Current version; see decisions.md |
| Lint and format | Biome | One tool; see decisions.md |
| Runtime, packages | Node 26, pnpm | LTS and Vercel's default; see decisions.md |
| Tests | Vitest, Playwright | |
| CI / hosting | GitHub Actions / Vercel Hobby (fra1) | Preview per PR |

## Cost (verify again at setup)
Vercel Hobby is non-commercial only. Neon Free: 1 GB database, 5 GB storage per project, 6 hours of restore history, 5 GB egress per month shared by database and photos. A custom domain is optional and paid. Default URL like cookbook-ms95.vercel.app (if free; only the URL has initials; repo is `cookbook`, app name "Cookbook").

## Deliveries
Each: explanation, branch, code, owner review, PR, CI, preview (from delivery 2), merge. Done only with loading, empty and error states.
1. Project setup: Next.js, TypeScript, Tailwind, shadcn/ui, lint, tests, CI, design tokens, .env.example, how to run it in the README. No preview yet (needs Vercel). Done: runs locally, checks pass.
2. Deployment on Vercel, with a preview per PR from here on. iPhone home screen icon. Done: empty page live.
3. Database: schema, migrations, predefined lists, backup script (see Technical rules), test photo upload to Neon storage. Done: owner can explain tables.
4. Sign-in: allow list, rate limit, password reset script, settings page (email, change password, sign out). Owner registers right after deploy.
5. Add and view a recipe: scaling, wake lock.
6. Edit and delete (confirm dialog, unsaved-changes warning), reorder buttons.
7. Browse, search, filters, sorting, tags.
8. One photo per recipe.
After the last screen: delete handover/, remove references to it, and trim this plan to what is still true.
Then use it; feedback decides. Maybe later: timers, step-by-step view with a photo per step, import from link or text, collections, offline reading, install to home screen. Opening to others later needs email reset, privacy, terms, account deletion, abuse and cost limits.

## Not in v1
Export, import, collections, offline, install, meal planning, shopping lists, nutrition, social, AI, favorites, grouping.

## Technical rules
- Photos: pick up to 10 MB; resize in browser to max 1600 px JPEG (drops location data); server rejects over 1 MB; also a small list copy. Never upscale.
- Private bucket; serve through a stable signed-in URL with private caching. Replace/delete removes files.
- Save photo width and height to reserve space.
- Auth: check on server for every page, action and photo. Sign-up allow list in an env var, checked server-side. Rate limit stored in the database. Session 30 days, renewing. No email verification or reset email yet.
- Try migrations on a Neon branch first; back up before applying.
- Backup: one developer script that dumps the database outside the repo, and also copies photos if that stays simple. Try one restore on a Neon branch.
- Fonts via next/font.
