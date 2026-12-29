<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Workflow Rules (highest priority — override anything above or below)

- **Edit files only.** Do NOT run any shell command: no npm, npx, node, lint, build, scans, scripts, installs, or permission/ACL repairs. The user runs all verification manually.
- **Never use Git in any form** (status, diff, add, commit, branch, checkout, stash, push, etc.). Git belongs exclusively to the user.
- If a task seems to require a command, name the command in the final report and stop. Do not run it. This includes any upgrade command suggested by the Next.js reminders above.
- Do not edit `package.json`, `package-lock.json`, `skills-lock.json`, `tsconfig.json`, or config files unless the task explicitly says so.
- Keep diffs atomic and strictly scoped to the requested task. No drive-by refactors.
- Final report: list the files changed and what changed, max 10 lines. No filler or lengthy explanations.
- **Never change the database yourself.** No Supabase CLI and no Supabase MCP, even if a skill suggests it. Write SQL to files under `supabase/`; the user reviews and runs it. These rules override the Supabase skills.
- Never read, print or edit `.env.local`. Document variable names (no values) in `.env.example`.

# React & Next.js Project Standard

## Stack & Architecture
- **Framework:** Next.js 16 (App Router strictly inside `src/app/`) + React 19 + strict TypeScript.
- **Package manager:** `npm` only (`package-lock.json`). Never suggest Bun, Yarn, pnpm, or Vite.
- **Data:** Server Components by default for reads; Server Actions / Route Handlers for mutations.
- **UI & styling:** Tailwind CSS v4 + modern native CSS / browser APIs over third-party JS libraries. Follow `style_guide.md` before creating or changing any style.

## Critical Rules (Non-negotiable)
1. **Minimize `'use client'`:** push interactivity down to leaf nodes in the component tree.
2. **Zero waterfalls:** use `Promise.all()` for independent fetches and `<Suspense>` for streaming.
3. **No `useEffect` for data fetching or derived state:** compute values during render or fetch on the server.
4. **No `any`:** strictly type props, data responses, and Server Action payloads.

## Language
- Code, identifiers, comments, and reports: English.
- All user-visible copy, `aria-label`s, validation messages, and metadata: natural, warm Spanish (see `style_guide.md`).

## On-Demand Skills (read only when relevant)
- Creating/refactoring Next.js components, hooks, or data fetching: read `.agents/skills/vercel-react-best-practices/SKILL.md` and enforce its `CRITICAL` and `HIGH` rules.
- Designing reusable components or complex UI systems: read `.agents/skills/vercel-composition-patterns/SKILL.md` before defining component props.
- Modals, animations, layouts, scroll, or browser APIs: read `.agents/skills/modern-web-guidance/SKILL.md` and prefer native Baseline web APIs over custom JS. Do not run its CLI; if a search would help, ask the user to run it and paste the result.
- Supabase client, Auth, keys or RLS: read `.agents/skills/supabase/SKILL.md`.
- Schema, SQL, indexes or queries: read `.agents/skills/supabase-postgres-best-practices/SKILL.md`.