# Plan

What is not built yet. Remove each part once it is built: the code and README.md take over.

## Goal
Add, view, edit, delete, search and browse your own recipes, and follow them while cooking. Mostly used on a phone, sometimes desktop. US English, metric units. Must fit 100 to 1,000 recipes and still work after months without visits. Only allowed people can sign in; maybe more users later.

## Deliveries
Each is done only with loading, empty and error states.

2. **Vercel:** hosting (Hobby plan, fra1 region), a preview for each PR, iPhone home screen icon (180 px PNG). Done: the page is live.
3. **Database:** schema, migrations, predefined lists, backup script, test photo upload. Done: the owner can explain the tables.
4. **Sign-in:** allow list, rate limit, password reset script, settings page (email, change password, sign out). The owner registers right after the deploy.
5. **Add and view a recipe:** scaling, screen stays on while cooking.
6. **Edit and delete:** confirm dialog, unsaved-changes warning, reorder buttons.
7. **Browse:** search, filters, sorting, tags.
8. **One photo per recipe.**

Then use it; feedback decides. Maybe later: timers, step-by-step view with a photo per step, import from link or text, collections, offline reading, install to home screen. Opening to others also needs email reset, privacy, terms, account deletion, and abuse and cost limits.

Not planned: export, meal planning, shopping lists, nutrition, social, AI, favorites, grouping.

## Chosen tools
Check limits and versions again when setting each one up.

- **Neon Postgres (Frankfurt), free plan:** no card, no pause after inactivity. 1 GB database, 6 hours of restore history. Supabase's free plan pauses after a week. [Plans](https://neon.com/docs/introduction/plans)
- **Neon Object Storage:** 5 GB. New (September 2026), so prove it in delivery 3; if it fails, replace it, never keep two. Vercel Blob has 1 GB, Cloudflare R2 needs a card. [Docs](https://neon.com/docs/storage/overview)
- **Traffic:** database and photos share 5 GB a month. Above that the database is suspended until the next month, never billed. Small list photos and browser caching keep it low.
- **Drizzle:** latest stable version, not a release candidate. Compare briefly with Prisma before starting.
- **Better Auth, email and password:** users stay in our own database and we control who can sign up. No Google or GitHub sign-in.
- **Zod** for validation, **Postgres full-text and pg_trgm** for typo-tolerant search.
- **Up/down buttons, not drag and drop:** the drag libraries were unfinished or unreliable on phones.
- **Vercel Hobby:** free, non-commercial only.
- **Not verified:** that Vercel and Neon never remove projects that have been idle for a long time.

## Technical rules
- Photos: pick up to 10 MB; resize in the browser to at most 1600 px JPEG (drops location data); the server rejects over 1 MB; also a small copy for lists. Never upscale. Save width and height to reserve space.
- Photos are not public: serve them through a stable address that requires sign-in, cached only in the user's browser. Replacing or deleting a photo removes its files.
- Sign-in is checked on the server for every page, action and photo. The sign-up allow list is an environment variable. Rate limits are stored in the database. Sessions last 30 days and renew. No email verification or reset email yet.
- Try migrations on a Neon branch first, and back up before applying them.
- Backup: one developer script that saves the database outside the repo, and photos too if that stays simple. Try one restore on a Neon branch.
