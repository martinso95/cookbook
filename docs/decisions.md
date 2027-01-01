# Decisions and research (late Dec 2026 to 1 Jan 2027). Re-verify before relying.

- Neon over Supabase: Supabase free pauses after a week idle. https://makerkit.dev/blog/saas/supabase-pricing
- Neon Object Storage over Vercel Blob (1 GB) and Cloudflare R2 (needs card). Newest dependency (GA Sept 2026): prove it in delivery 3; if it fails, replace it, never keep two. https://neon.com/docs/storage/overview
- Better Auth over hosted Clerk or Neon managed auth: own the sign-up rule, learn it. scrypt and rate limiting: https://better-auth.com/docs/1.6/reference/security . This comparison was partly judgment.
- No Google sign-in (unused OAuth clients can be deleted after 6 months) or GitHub sign-in (users would need GitHub).
- Up/down buttons over drag: @dnd-kit/react still 0.x, @dnd-kit/core without release since Dec 2024, Pragmatic reported finicky on mobile.
- Drizzle: on 1 Jan 2027 stable is 0.45.4, 1.0 is a release candidate. Use stable, pinned. Not compared in depth with Prisma 8; confirm in delivery 3.
- Node 26: LTS until April 2029 and Vercel's default (doc dated Oct 2026). https://vercel.com/docs/functions/runtimes/node-js/node-js-versions
- Not verified: that Vercel never removes idle Hobby projects; that Neon never removes idle projects; Tailwind, shadcn/ui, Zod, Vitest, Playwright were chosen as established defaults without a comparison.
- Biome over ESLint + Prettier: eslint-config-next 16.5.3 needs TypeScript below 6.1 and three of its plugins declare support only up to ESLint 9, which is end-of-life. Cost: some Next.js-specific ESLint rules are lost. Biome with TypeScript 7 is not yet tried here: prove it in delivery 1. https://eslint.org/version-support/
- TypeScript 7: supported by next build. https://nextjs.org/docs/app/api-reference/config/typescript
- pnpm over npm: strict about undeclared dependencies, fast. Judgment, not benchmarked.
- `next dev` maintains a marked block in AGENTS.md pointing to the Next.js docs in node_modules. Keep and commit it. https://nextjs.org/docs/app/guides/ai-agents
- Predefined lists in code, not lookup tables: only developers change them, and one source keeps forms, filters and validation equal.
- Neon egress: above 5 GB a month the database is suspended until the next period, never billed. Accepted for one user; small list copies and browser caching keep it low. https://neon.com/docs/introduction/plans
- Public repo: free branch protection. No license file for now.
