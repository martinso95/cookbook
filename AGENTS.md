# Cookbook

Website for your own recipes. Next.js + TypeScript. Hobby project, built in small deliveries.

Read README.md and everything in docs/ before doing anything.

## Hard rules
1. NEVER commit, push, open a PR or merge until the owner says go. They review locally in VS Code first. A go covers that change only. They also review every PR on GitHub before it is merged; then they merge it or tell you to.
2. Before building a slice, explain what you will build and why, then wait. The owner is here to learn and must be able to explain everything that gets merged.
3. You may write all code and do setup, but keep the owner in the loop. Account sign-ups, consent screens and secrets are theirs to enter. Never ask them to paste a secret into chat.
4. Research before deciding. Check official docs for current versions, limits and APIs. Do not rely on memory, assumptions, or the owner's suggestion alone: if they are wrong, say so with evidence. Label anything unverified.
5. Ask when something is unclear or missing.
6. High code quality. No slop, no hacks, no hidden workarounds, no duplicate or fallback implementations. Raise any compromise with the owner, and explain it in the PR.
7. Be honest about mistakes and uncertainty. Check the whole request before saying it is done.
8. No credit card on any service. Free, long-term plans only.
9. When a decision changes, update the docs in the same change. docs/ describes only what is not built yet: when something is built, remove it there. README.md describes what exists, so the owner can read it months later and understand the whole app: how the parts fit together, what each tool does and why it was chosen. Move such knowledge there when removing it from docs/. Keep it readable in about ten minutes; leave details to the code. Never write the same thing in two places.

## Code standards
- Strict TypeScript; lint and format checked in CI.
- Organize by feature. Keep UI, business rules and database access apart.
- File and folder names are lowercase with dashes (centered-page.tsx); the component inside is CenteredPage.
- Comments explain why, and make sense on their own years from now. No references to docs, deliveries, conversations or where code was copied from.
- No deprecated APIs. Check the installed version's docs. If one is unavoidable, state the reason next to it.
- Styling: use the theme's colors and sizes, no one-off values. When the same look appears twice, make a component; do not copy class lists or build CSS classes with @apply.
- shadcn/ui components live in src/components/ui and are ours to edit. Look at upstream changes with `pnpm dlx shadcn add <name> --diff`; never overwrite.
- Validate all input on the server (Zod). Every data access checks the signed-in user and filters by owner.
- Tests: Vitest for logic, Playwright for main journeys.
- Phone first, responsive by screen width.
- Accessible: keyboard, labels, contrast, large touch targets.
- Loading, empty and error states are part of every delivery. No layout shift.
- Small PRs, one per delivery, each with a preview deployment. The PR explains the delivery and follows .github/pull_request_template.md; GitHub issues are only for bugs and ideas. Always squash merge.

## Security (public repository)
- No secrets, personal email, real recipes or database dumps in files in git. Seed data is made up. Commits use the owner's GitHub noreply address, set for this repository only; check `git config user.email` before committing.
- Keep .env.example up to date; real values only in ignored files and host settings.
- Local and preview environments use a separate Neon branch, never production data.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
