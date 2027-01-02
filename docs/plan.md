# Plan

What is not built yet. Once a part is built, remove it here and explain it in README.md: how it works, and why it was chosen.

## Goal
Add, view, edit, delete, search and browse your own recipes, and follow them while cooking. Mostly used on a phone, sometimes desktop. US English, metric units. Must fit 100 to 1,000 recipes and still work after months without visits. Only allowed people can sign in; maybe more users later.

## Deliveries
Each is done only with loading, empty and error states.

3. **Database:** backup script with one test restore, then a test photo upload. One PR each.
4. **Sign-in:** allow list, rate limit, password reset script, settings page (email, change password, sign out). Also the database connection on Vercel, made-up recipes, and a test database for the browser tests. The owner registers right after the deploy.
5. **Add and view a recipe:** scaling, screen stays on while cooking.
6. **Edit and delete:** confirm dialog, unsaved-changes warning, reorder buttons.
7. **Browse:** search, filters, sorting, tags.
8. **One photo per recipe.**

Then use it; feedback decides. Maybe later: timers, step-by-step view with a photo per step, import from link or text, collections, offline reading, install to home screen. Opening to others also needs email reset, privacy, terms, account deletion, and abuse and cost limits.

Not planned: export, meal planning, shopping lists, nutrition, social, AI, favorites, grouping.

## Chosen tools
Check limits and versions again when setting each one up.

- **Neon Object Storage:** 5 GB. New (September 2026), so prove it in delivery 3; if it fails, replace it, never keep two. Vercel Blob has 1 GB, Cloudflare R2 needs a card. [Docs](https://neon.com/docs/storage/overview)
- **Traffic:** photos count toward the same 5 GB a month as the database. Small list photos and browser caching keep it low.
- **Better Auth, email and password:** users stay in our own database and we control who can sign up. No Google or GitHub sign-in.
- **Connect Vercel to Neon by hand**, not with Neon's Vercel integration: by default that copies the production data for every preview. Previews get the `development` connection string, the live site gets `production`.
- **`embedded-postgres` for the browser tests:** real Postgres as a development package, without Docker. Use the same major version as Neon. Its releases are labeled beta, and it is not yet tried in CI or with the website; if it fails, use Docker. PGlite is smaller, but an unfinished save on one connection made the others wait.
- **Drizzle 1.0** is not released yet and has breaking changes. Upgrade once it is stable and Better Auth supports that version.
- **Zod** for validation, **Postgres full-text and pg_trgm** for typo-tolerant search.
- **Up/down buttons, not drag and drop:** the drag libraries were unfinished or unreliable on phones.
- **Not verified:** that Vercel and Neon never remove projects that have been idle for a long time.

## Technical rules
- Photos: pick up to 10 MB; resize in the browser to at most 1600 px JPEG (drops location data); the server rejects over 1 MB; also a small copy for lists. Never upscale. Save width and height to reserve space.
- Photos are not public: serve them through a stable address that requires sign-in, cached only in the user's browser. Replacing or deleting a photo removes its files.
- Sign-in is checked on the server for every page, action and photo. The sign-up allow list is an environment variable. Rate limits are stored in the database. Sessions last 30 days and renew. No email verification or reset email yet.
- Made-up recipes: one file in the codebase, covering normal and extreme cases (only a title, a very long title, many ingredients, no amounts). A command puts them in `development`, replacing what is there. It must refuse to run on `production`.
- Browser tests: each run starts an empty temporary database, applies the migrations, adds the made-up recipes and a test account, and deletes the database afterwards. Tests sign in through the real login page; there is no bypass.
- Backup: one developer script that saves the database outside the repo, and photos too if that stays simple. Try one restore on a Neon branch.
