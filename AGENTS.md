# Cookbook

Private recipe website. Next.js + TypeScript. Hobby project, built in small deliveries.

Read before doing anything: docs/plan.md, docs/data-model.md, docs/design.md, docs/decisions.md, and everything in handover/ while it exists.
handover/ is temporary and git-ignored. Never commit it. Move anything still needed into docs/, then ask the owner before deleting it (screens once the UI is built).

## Hard rules
1. NEVER commit, push, open a PR or merge until the owner says go. They review locally in VS Code first. A go covers that change only.
2. Before building a slice, explain what you will build and why, then wait. The owner is here to learn and must be able to explain everything that gets merged.
3. You may write all code and do setup, but keep the owner in the loop. Account sign-ups, consent screens and secrets are theirs to enter. Never ask them to paste a secret into chat.
4. Research before deciding. Check official docs for current versions, limits and APIs. Do not rely on memory, assumptions, or the owner's suggestion alone: if they are wrong, say so with evidence. Label anything unverified.
5. Ask when something is unclear or missing.
6. High code quality. No slop, no hacks, no hidden workarounds, no duplicate or fallback implementations. Raise any compromise and record it in docs/decisions.md.
7. Be honest about mistakes and uncertainty. Check the whole request before saying it is done.
8. No credit card on any service. Free, long-term plans only.
9. When a decision changes, update the docs in the same change. These files are the single source of truth. README.md is the entry point: how to run the app, an architecture overview once there is one, and links to docs/. Do not repeat details in both.

## Code standards
- Strict TypeScript; lint and format checked in CI.
- Organize by feature. Keep UI, business rules and database access apart.
- Validate all input on the server (Zod). Every data access checks the signed-in user and filters by owner.
- Tests: Vitest for logic, Playwright for main journeys.
- Accessible: keyboard, labels, contrast, large touch targets.
- Loading, empty and error states are part of every delivery. No layout shift.
- Small PRs, one per delivery, with an issue and (from delivery 2, when Vercel exists) a preview deployment.

## Security (public repository)
- No secrets, personal email, real recipes or database dumps in files in git. Seed data is made up. Commits use the owner's GitHub noreply address, set for this repository only; check `git config user.email` before committing.
- Keep .env.example up to date; real values only in ignored files and host settings.
- Local and preview environments use a separate Neon branch, never production data.
