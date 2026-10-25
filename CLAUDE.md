# CLAUDE.md — Project rules for Claude Code

> Read TECHNICAL_STANDARDS.md for full details. This file is the quick-reference enforcement layer.

## Hard rules (violating any of these is a bug)

1. **No Next.js. No Vercel. No SSR.** Every web app is a Vite SPA on Cloudflare Pages.
2. **No server-side rendering patterns.** No `getServerSideProps`, no middleware.ts, no `@supabase/ssr`. Auth is client-side via `useRequireAuth()` hook.
3. **Every Supabase table has RLS enabled.** Every migration includes the policy. No exceptions.
4. **API keys never touch the browser.** Secret keys live in Hono worker env vars on CF Workers. Browser calls Hono, Hono calls the external API.
5. **The Supabase anon key is public by design.** RLS protects data, not the key. Never treat it as a secret.
6. **Validate inputs at 3 layers:** Client (Zod + react-hook-form) → Hono (same Zod schema) → Postgres (CHECK constraints + RLS).
7. **Algorithms default to browser execution.** Only use server (Hono/Edge Functions) when the logic needs cross-user data or external API calls.
8. **Shared logic goes in `packages/engine/`.** Pure TypeScript functions. No React, no Supabase, no side effects. Must work in browser, React Native, and CF Workers.

## Stack (do not deviate)

- **Frontend:** Vite + React 19 + TanStack Router + Zustand + TanStack Query + shadcn/ui + Tailwind v4
- **Mobile:** Expo + React Native + NativeWind
- **Server logic:** Hono on Cloudflare Workers
- **Backend:** Supabase (single project, all apps)
- **Storage:** Cloudflare R2 (large media), Supabase Storage (small files)
- **Deploy:** CF Pages (web), CF Workers (API), EAS (mobile)

## When writing code

- Use TanStack Router loaders for data fetching. Never `useEffect(() => fetch(...), [])`.
- Every route must have a `pendingComponent` (skeleton screen). No blank pages. No centered spinners.
- Lazy-load all routes. Only root layout loads eagerly.
- Use Zod for all schema validation. Share schemas between client and Hono via `packages/engine/`.
- Tailwind only for styling. No CSS modules, no styled-components, no custom CSS classes.
- Lucide React for icons. No other icon libraries.
- Arabic/RTL support required. Use Cairo + IBM Plex Sans Arabic fonts. Test both directions.

## Integration patterns

| Need | Pattern | Where it runs |
|------|---------|---------------|
| CRUD operations | Supabase client SDK | Browser (direct) |
| AI / LLM calls | Hono proxy + streaming | CF Workers |
| Payment processing | Stripe/Moyasar via Hono | CF Workers |
| Webhook receiving | Hono endpoint + sig verification | CF Workers |
| Email sending | Resend via Hono or Edge Function | CF Workers / Supabase |
| File upload | R2 presigned URL via Hono, then direct upload | CF Workers → R2 |
| Scheduled jobs | CF Workers cron trigger → Hono | CF Workers |
| Cross-app data | Postgres JOIN across `{app}_` tables | Supabase |
| Realtime updates | Supabase Realtime subscriptions | Browser (WebSocket) |

## Database conventions

- Table names: `{app_prefix}_{entity}` (e.g., `majd_workouts`, `runa_deals`)
- Every table: `id` (uuid PK), `user_id` (FK to auth.users), `created_at`, `updated_at`
- Multi-tenant tables add: `org_id` (FK)
- All timestamps: `timestamptz`, never `timestamp`
- Use `gen_random_uuid()` for IDs, never auto-increment

## File structure (web apps)

```
src/
  components/ui/        # shadcn/ui
  components/{app}/     # App-specific
  hooks/                # useAuth, useRequireAuth, custom hooks
  lib/                  # supabase.ts, api.ts (Hono client)
  routes/               # TanStack Router file-based routes
  stores/               # Zustand stores
  main.tsx
```

## Before committing

- [ ] No SSR patterns introduced
- [ ] RLS policies exist for any new tables
- [ ] Zod validation on client AND Hono for any new endpoints
- [ ] Route has a skeleton/pending component
- [ ] Route is lazy-loaded
- [ ] No API keys in client code
- [ ] Shared logic is in `packages/engine/` if used by >1 app
- [ ] AR/RTL tested if UI was modified
