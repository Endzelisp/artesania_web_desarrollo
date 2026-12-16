<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# React & Next.js Project Standard

## Stack & Architecture
- **Framework:** Next.js 16 (App Router strictly inside `src/app/`) + React 19 + strict TypeScript.
- **Package Manager:** `npm` strictly (`package-lock.json`). Do NOT use Bun, Yarn, pnpm, or Vite.
- **Data:** Server Components by default for reads; Server Actions / Route Handlers for mutations.
- **UI & Styling:** Tailwind CSS v4 + modern native CSS / browser APIs over third-party JS libraries (follow `style_guide.md` when applicable).

## Critical Rules (Non-negotiable)
1. **Minimize `'use client'`:** Push interactivity down to leaf nodes in the component tree.
2. **Zero waterfalls:** Use `Promise.all()` for independent fetches and `<Suspense>` for streaming.
3. **No `useEffect` for data fetching or derived state:** Compute values during render or fetch on the server.
4. **No `any`:** Strictly type props, data responses, and Server Action payloads.
5. **Token-efficient output:** Deliver clean, production-ready code directly. Skip conversational filler and lengthy explanations unless asked.

## On-Demand Skills (Load only when relevant)
- **Creating/refactoring Next.js components, hooks, or data fetching:**
  Read `.agents/skills/vercel-react-best-practices/SKILL.md` and enforce `CRITICAL` and `HIGH` rules.
- **Designing reusable components or complex UI systems:**
  Read `.agents/skills/vercel-composition-patterns/SKILL.md` before defining component props.
- **Implementing modals, animations, layouts, scroll, or browser APIs:**
  Run `npx modern-web-guidance@latest search "<topic>"` to prefer native Baseline web APIs over custom JS.

## Verification & Workflow
- Run `npx modern-web-guidance@latest legacy-scan src/` before finishing tasks that modify CSS or browser APIs.
- Run `npm run lint` to ensure zero TypeScript errors before completing a task.
- Keep diffs atomic and strictly scoped to the requested task.
