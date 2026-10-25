# Technical Standards — Aziz Platform Portfolio

> This document is the single source of truth for all technical decisions across the Aziz product portfolio. Every new app, feature, and refactor must follow these standards. Claude Code: read this file before writing any code.

---

## 1. Stack specification

### Frontend (all web apps)

| Layer | Technology | Version | Notes |
|-------|-----------|---------|-------|
| Build tool | Vite | Latest stable | SWC plugin for React. Output: static HTML/JS/CSS |
| UI framework | React | 19.x | Shared mental model with React Native (Majd) |
| Routing | TanStack Router | Latest | File-based routing, type-safe params, route loaders |
| State management | Zustand | 5.x | With persist middleware for offline support |
| Data fetching | TanStack Query | 5.x | Server state, caching, background refetch |
| Forms | react-hook-form + Zod | Latest | Schema validation, type-safe forms |
| UI components | shadcn/ui + Radix UI | Latest | Copy-paste components, tree-shakeable |
| Styling | Tailwind CSS | v4 | LightningCSS engine. Utility-first |
| Icons | Lucide React | Latest | Consistent across portfolio |
| Animation | Framer Motion | Latest | Only where UX requires it. No decorative animation |

### Mobile (Majd only)

| Layer | Technology | Version | Notes |
|-------|-----------|---------|-------|
| Framework | Expo SDK | Latest stable | With expo-router for file-based routing |
| UI | React Native + NativeWind | Latest | Tailwind syntax compiled to native styles |
| Auth | expo-apple-authentication | Latest | Apple Sign-In + Supabase Auth |
| Fonts | Cairo + IBM Plex Sans Arabic | — | Bilingual AR/EN support |

### Server logic (when needed)

| Layer | Technology | Version | Notes |
|-------|-----------|---------|-------|
| Framework | Hono | Latest | Built for Cloudflare Workers |
| Runtime | Cloudflare Workers | — | Edge compute, 100K req/day free |
| Deployment | Wrangler CLI | Latest | `wrangler deploy` |

### Backend

| Layer | Technology | Notes |
|-------|-----------|-------|
| Database | Supabase (Postgres) | Single project for all apps |
| Auth | Supabase Auth | PKCE flow, JWT tokens |
| Realtime | Supabase Realtime | WebSocket subscriptions |
| Edge functions | Supabase Edge Functions | For DB-triggered workflows |
| Storage (small) | Supabase Storage | Avatars, small files |
| Storage (large) | Cloudflare R2 | Exercise videos, media. S3-compatible |

### Deployment

| Target | Platform | Cost |
|--------|----------|------|
| All web frontends | Cloudflare Pages | $0 |
| Server logic / API gateway | Cloudflare Workers | $0-5/mo |
| Mobile builds | EAS Build (Expo) | $0 |
| Subscriptions | RevenueCat | $0 under $2.5K MTR |
| Database + Auth | Supabase | $0-25/mo |
| Media storage | Cloudflare R2 | $0 under 10GB |

**Total infrastructure budget: $5-30/mo for 10-15 apps.**

---

## 2. Forbidden technologies

Do not use any of the following. If existing code uses them, refactor away.

| Technology | Reason |
|-----------|--------|
| Next.js | SSR creates Vercel dependency. All our apps are behind auth — SSR provides zero benefit |
| Vercel | Cost + ethical concerns. Not negotiable |
| Netlify | No advantage over Cloudflare Pages for our use case |
| Express / Fastify | Require Node.js server. Cannot run on CF Workers |
| Firebase / Firestore | NoSQL breaks cross-app queries needed for Aziz unified profile |
| localStorage for primary data | Data loss risk. Use Zustand persist → AsyncStorage (mobile) or IndexedDB (web) with Supabase sync as backup |
| Server-side rendering | None of our apps need it. All are behind login walls. No SEO requirement |
| `@supabase/ssr` | SSR auth middleware package. Use client-side auth with `@supabase/supabase-js` |
| `getServerSideProps` / `getStaticProps` | Next.js patterns. We don't use Next.js |

---

## 3. Architecture rules

### 3.1 No SSR — everything is a SPA

Every web app builds to static files via `vite build` and deploys to Cloudflare Pages. There are zero server-side rendering requirements because:

- All apps are behind Supabase Auth (no public pages for SEO)
- Data is fetched client-side via Supabase SDK (browser → Supabase direct)
- API keys are proxied through Hono workers, not embedded in server-rendered HTML
- Auth guards are React hooks (`useAuth()`), not server middleware

If you think an app needs SSR, you are wrong. Re-read this section and find the SPA solution.

### 3.2 Single Supabase project

All apps share one Supabase project. This enables the unified Aziz identity.

**Table naming convention:**
```
{app_prefix}_{entity}
```

Examples:
- `majd_workouts`, `majd_exercises`, `majd_user_profiles`
- `runa_deals`, `runa_orgs`, `runa_contacts`
- `mizan_tickets`, `mizan_scores`, `mizan_phases`
- `aziz_preferences`, `aziz_activity_log`

**Every table must have:**
- `id` — UUID, primary key, default `gen_random_uuid()`
- `user_id` — UUID, foreign key to `auth.users(id)`, NOT NULL
- `created_at` — timestamptz, default `now()`
- `updated_at` — timestamptz, default `now()`, with trigger for auto-update

**Multi-tenant tables (Runa) additionally have:**
- `org_id` — UUID, foreign key to `runa_orgs(id)`, NOT NULL

### 3.3 Row-Level Security (RLS) is mandatory

Every table must have RLS enabled. No exceptions.

**Standard user-scoped policy:**
```sql
CREATE POLICY "Users can only access their own data"
ON {table_name}
FOR ALL
USING (auth.uid() = user_id);
```

**Multi-tenant policy (Runa):**
```sql
CREATE POLICY "Users can only access their org data"
ON runa_{table}
FOR ALL
USING (
  org_id IN (
    SELECT org_id FROM runa_org_members
    WHERE user_id = auth.uid()
  )
);
```

Never rely on application code for access control. RLS is the security layer.

### 3.4 Three integration patterns

Every external service integration follows one of these patterns:

**Pattern 1 — Direct client SDK (no secret needed):**
Browser calls the service directly. Used for: Supabase, RevenueCat, Sentry, Plausible, Supabase Storage.

**Pattern 2 — Hono proxy (secret key needed):**
Browser → Hono worker (validates JWT, adds API key) → external API. Used for: Anthropic Claude, OpenAI, Stripe (server-side), Resend, WhatsApp Business API.

**Pattern 3 — Webhook receiver (external service calls us):**
External service → Hono worker endpoint (verifies signature) → writes to Supabase. Used for: Stripe webhooks, RevenueCat webhooks, WhatsApp inbound messages.

**Rule of thumb:** If the SDK docs say "never expose this key in client code," use Pattern 2. If the service sends events to you, use Pattern 3. Everything else is Pattern 1.

### 3.5 Algorithm placement tiers

Run logic at the cheapest layer that can handle it:

**Tier 1 — Browser (React/RN):** Pure computation on local data. Instant, free, works offline. Examples: workout set/rep calculators, macro calculators, progressive overload logic, scoring engines, streak calculations, training rotation selection, periodization logic.

**Tier 2 — Supabase (Postgres functions):** When the algorithm needs cross-user data or must be tamper-proof. Examples: leaderboard ranking, phase gate verification, cross-app Aziz profile rollups, aggregate analytics.

**Tier 3 — Hono / Edge Functions:** When the logic needs external API calls or is too complex for SQL. Examples: AI-powered workout generation (Claude), AI nutrition coaching, automated email sequences, webhook processing chains.

**Tier 4 — Dedicated compute (future):** Long-running batch jobs exceeding CF Workers limits (30s free / 15min paid). Examples: batch AI processing for all users, ML model training. Not needed yet — add only when Tier 3 proves insufficient.

**Default to Tier 1.** If you're writing an algorithm and your first instinct is to put it on the server, stop and ask: does this actually need data the browser doesn't have? If not, it runs in the browser.

---

## 4. Shared algorithm engine

Deterministic algorithms (workout logic, nutrition calculations, scoring) live in a shared TypeScript package that can be imported by both Expo (Majd mobile) and Vite (web apps).

### Package structure

```
packages/
  engine/
    src/
      workout/
        progressive-overload.ts    # Weight/rep progression
        periodization.ts           # Mesocycle planning
        exercise-selection.ts      # Filter by equipment/muscle/goal
        volume-calculator.ts       # Sets × reps × weight
      nutrition/
        bmr.ts                     # Mifflin-St Jeor equation
        tdee.ts                    # BMR × activity multiplier
        macros.ts                  # Protein/carb/fat split by goal
        meal-planner.ts            # Distribute macros across meals
      scoring/
        mizan-engine.ts            # 5-layer daily scoring
        streak.ts                  # Consecutive day tracking
        trap-detection.ts          # Pattern-based alerts
      types/
        index.ts                   # Shared TypeScript interfaces
    package.json                   # name: "@aziz/engine"
    tsconfig.json
```

### Rules for engine code

- Pure functions only. No side effects, no API calls, no React hooks.
- Input: typed data objects. Output: typed result objects.
- 100% testable without any mocking.
- No dependency on Supabase, React, or any framework.
- Must work in: browser (Vite), React Native (Expo), CF Workers (Hono).

Example:
```typescript
// packages/engine/src/workout/progressive-overload.ts

interface WorkoutSet {
  weight: number;
  reps: number;
  rpe: number; // Rate of Perceived Exertion (1-10)
}

interface ProgressionResult {
  nextWeight: number;
  nextReps: number;
  reason: string;
}

export function calculateProgression(
  lastSets: WorkoutSet[],
  incrementKg: number = 2.5
): ProgressionResult {
  const avgRpe = lastSets.reduce((sum, s) => sum + s.rpe, 0) / lastSets.length;
  const lastWeight = lastSets[0].weight;
  const lastReps = lastSets[0].reps;

  if (avgRpe < 7) {
    return {
      nextWeight: lastWeight + incrementKg,
      nextReps: lastReps,
      reason: `RPE ${avgRpe.toFixed(1)} is below 7 — increase weight`,
    };
  }

  if (avgRpe > 9) {
    return {
      nextWeight: lastWeight,
      nextReps: Math.max(lastReps - 1, 3),
      reason: `RPE ${avgRpe.toFixed(1)} is above 9 — reduce reps for recovery`,
    };
  }

  return {
    nextWeight: lastWeight,
    nextReps: lastReps,
    reason: `RPE ${avgRpe.toFixed(1)} is in target range — maintain`,
  };
}
```

---

## 5. Hono API gateway specification

One shared Hono worker serves as the API gateway for all apps.

### Structure

```
services/
  api-gateway/
    src/
      index.ts              # Main Hono app, route mounting
      middleware/
        auth.ts             # JWT validation middleware
        cors.ts             # Per-app origin allowlist
        rate-limit.ts       # Per-user rate limiting via CF KV
      routes/
        ai.ts               # Claude / LLM proxy (streaming)
        webhooks/
          stripe.ts         # Stripe webhook handler
          revenucat.ts       # RevenueCat webhook handler
          whatsapp.ts       # WhatsApp Business API
        storage.ts          # R2 presigned URL generation
      lib/
        supabase.ts         # Supabase client factory
        validate.ts         # Shared Zod schemas
    wrangler.toml           # CF Workers config
    package.json
```

### Auth middleware

Every protected route must use the auth middleware:

```typescript
// src/middleware/auth.ts
import { createMiddleware } from 'hono/factory';
import { createClient } from '@supabase/supabase-js';

export const requireAuth = createMiddleware(async (c, next) => {
  const token = c.req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return c.json({ error: 'Missing token' }, 401);

  const supabase = createClient(c.env.SUPABASE_URL, c.env.SUPABASE_ANON_KEY);
  const { data: { user }, error } = await supabase.auth.getUser(token);

  if (error || !user) return c.json({ error: 'Invalid token' }, 401);

  c.set('user', user);
  c.set('supabase', supabase);
  await next();
});
```

### CORS configuration

Only allow requests from known app domains:

```typescript
// src/middleware/cors.ts
const ALLOWED_ORIGINS = [
  'https://runa.azizplatform.com',
  'https://mizan.azizplatform.com',
  'https://majd.azizplatform.com',
  'https://hub.azizplatform.com',
  // Add new apps here as they launch
];

// In development, also allow localhost
if (env === 'development') {
  ALLOWED_ORIGINS.push('http://localhost:5173');
}
```

### AI streaming proxy

```typescript
// src/routes/ai.ts
app.post('/ai/chat', requireAuth, async (c) => {
  const body = await c.req.json();
  // Validate with Zod before forwarding
  const parsed = aiRequestSchema.safeParse(body);
  if (!parsed.success) return c.json({ error: parsed.error }, 400);

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': c.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: parsed.data.model || 'claude-sonnet-4-20250514',
      max_tokens: parsed.data.max_tokens || 1024,
      messages: parsed.data.messages,
      stream: true,
    }),
  });

  return new Response(response.body, {
    headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' },
  });
});
```

### Secrets management

Never hardcode secrets. All keys go in CF Workers environment:

```bash
# Set via CLI (stored encrypted)
wrangler secret put ANTHROPIC_API_KEY
wrangler secret put STRIPE_SECRET_KEY
wrangler secret put STRIPE_WEBHOOK_SECRET
wrangler secret put RESEND_API_KEY
wrangler secret put WHATSAPP_TOKEN
```

Non-secret config goes in `wrangler.toml`:
```toml
[vars]
SUPABASE_URL = "https://xxx.supabase.co"
SUPABASE_ANON_KEY = "eyJ..."
ENVIRONMENT = "production"
```

---

## 6. Security standards

### 6.1 Authentication

- Use Supabase Auth with PKCE flow (default for SPAs)
- Tokens stored in httpOnly cookies, not localStorage
- Auth guard as a React hook/component, not server middleware:

```typescript
// src/hooks/useRequireAuth.ts
export function useRequireAuth() {
  const { session, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !session) {
      navigate({ to: '/login' });
    }
  }, [session, isLoading]);

  return { session, isLoading };
}
```

- Protected route layout:

```typescript
// src/routes/_authenticated.tsx
function AuthenticatedLayout() {
  const { session, isLoading } = useRequireAuth();

  if (isLoading) return <AppSkeleton />;
  if (!session) return null; // redirect happens in hook

  return <Outlet />;
}
```

### 6.2 Input validation

Validate at three layers:

1. **Client (UX):** Zod schema in react-hook-form. Shows inline errors.
2. **Hono worker (security):** Same Zod schema. Rejects malformed requests with 400.
3. **Database (integrity):** Postgres CHECK constraints and RLS policies.

Share Zod schemas between client and Hono via the shared engine package:

```typescript
// packages/engine/src/types/ai-request.ts
import { z } from 'zod';

export const aiRequestSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string().min(1).max(10000),
  })).min(1).max(50),
  model: z.string().optional(),
  max_tokens: z.number().int().min(1).max(4096).optional(),
});
```

### 6.3 CORS and CSP

**Cloudflare Pages `_headers` file (every app):**
```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.supabase.co; connect-src 'self' https://*.supabase.co https://api.azizplatform.com; font-src 'self'
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
```

### 6.4 Multi-tenant isolation (Runa)

- Every query is scoped by `org_id` via RLS — not application code
- Org membership is verified at the database level
- Even if application code has a bug that omits the org filter, RLS prevents cross-tenant data access
- Service role key is never used in client code or Hono workers — only in Supabase Edge Functions for admin operations

---

## 7. Performance standards

### 7.1 Bundle size budget

| Category | Budget (gzipped) |
|----------|-----------------|
| Framework (React + Router) | < 60 KB |
| App-specific code | < 80 KB |
| UI library (shadcn subset) | < 40 KB |
| Total initial load | < 180 KB |

Enforce with Vite's `build.rollupOptions.output.manualChunks` and `vite-plugin-bundle-analyzer`.

### 7.2 Route-based code splitting

Every route must be lazy-loaded:

```typescript
// src/routes/__root.tsx — only the shell loads immediately
// All child routes use lazy loading:

const DashboardRoute = createLazyFileRoute('/dashboard')({
  component: Dashboard,
});
```

### 7.3 Data fetching — kill the waterfall

Use TanStack Router loaders to prefetch data during navigation:

```typescript
export const Route = createFileRoute('/dashboard')({
  loader: async ({ context }) => {
    // This fires DURING navigation, not after component mounts
    return context.queryClient.ensureQueryData({
      queryKey: ['dashboard-stats'],
      queryFn: () => supabase.from('runa_deals').select('*'),
    });
  },
  component: Dashboard,
});
```

### 7.4 Skeleton screens

Every page must show a skeleton within 200ms. Never show a blank white page or a centered spinner.

```typescript
export const Route = createFileRoute('/dashboard')({
  pendingComponent: DashboardSkeleton, // Shows immediately during data fetch
  component: Dashboard,
});
```

### 7.5 Service worker caching

Use `vite-plugin-pwa` for offline app shell caching:

```typescript
// vite.config.ts
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        runtimeCaching: [{
          urlPattern: /^https:\/\/.*\.supabase\.co\/.*/i,
          handler: 'NetworkFirst',
          options: { cacheName: 'supabase-api', expiration: { maxEntries: 50 } },
        }],
      },
    }),
  ],
});
```

---

## 8. Project structure template

Every new web app follows this structure:

```
apps/
  {app-name}/
    public/
      _headers                    # CSP and security headers
      _redirects                  # CF Pages redirect rules
    src/
      components/
        ui/                       # shadcn/ui components (copied in)
        {app}/                    # App-specific components
      hooks/
        useAuth.ts                # Auth state hook
        useRequireAuth.ts         # Protected route hook
      lib/
        supabase.ts               # Supabase client singleton
        api.ts                    # Hono gateway client
      routes/
        __root.tsx                # Root layout
        _authenticated.tsx        # Auth guard layout
        _authenticated/
          index.tsx               # Dashboard
          settings.tsx            # Settings
      stores/
        index.ts                  # Zustand stores
      main.tsx                    # Entry point
    index.html
    vite.config.ts
    tailwind.config.ts
    tsconfig.json
    package.json
```

### New app creation checklist

When creating a new app:

1. Copy the template structure above
2. Update `_headers` with the app-specific CSP
3. Add the app's domain to the Hono CORS allowlist
4. Create `{app_prefix}_` tables in Supabase with RLS policies
5. Add a new CF Pages project connected to the repo's `apps/{app-name}` directory
6. Update the Aziz Hub dashboard to include the new app's data

---

## 9. Deployment workflow

### Web apps (CF Pages)

```bash
# Each app auto-deploys on push to main
# CF Pages config per app:
#   Build command: cd apps/{app-name} && npm run build
#   Output directory: apps/{app-name}/dist
#   Root directory: /
```

### Hono API gateway (CF Workers)

```bash
cd services/api-gateway
wrangler deploy
```

### Mobile app (Majd)

```bash
# Preview build
eas build --profile preview --platform ios

# Production build
eas build --profile production --platform all
eas submit --platform all
```

### Database migrations

```bash
# Create migration
supabase migration new {description}

# Apply locally
supabase db reset

# Push to production
supabase db push
```

---

## 10. Naming conventions

| Item | Convention | Example |
|------|-----------|---------|
| App directories | kebab-case | `apps/company-os/` |
| Components | PascalCase | `DealCard.tsx` |
| Hooks | camelCase with `use` prefix | `useWorkoutHistory.ts` |
| Stores | camelCase with `Store` suffix | `workoutStore.ts` |
| Supabase tables | snake_case with app prefix | `majd_workouts` |
| Supabase columns | snake_case | `created_at`, `user_id` |
| Hono routes | kebab-case paths | `/ai/chat`, `/webhooks/stripe` |
| Environment variables | SCREAMING_SNAKE_CASE | `ANTHROPIC_API_KEY` |
| TypeScript interfaces | PascalCase with `I` prefix (optional) | `WorkoutSet` or `IWorkoutSet` |
| Zod schemas | camelCase with `Schema` suffix | `aiRequestSchema` |
| CSS classes | Tailwind utilities only | No custom class names |
| Git branches | `{type}/{description}` | `feat/workout-engine`, `fix/auth-redirect` |

---

## 11. Claude Code instructions

When working on any project in this portfolio:

1. **Read this file first.** Before writing any code, verify your approach aligns with these standards.

2. **Never suggest Next.js, Vercel, or SSR.** The decision is final. If a problem seems to require SSR, the solution is either a Hono worker or a client-side pattern.

3. **Default to Tier 1 (browser) for algorithms.** Only escalate to Tier 2/3 if the logic genuinely requires cross-user data or external API calls.

4. **Every table gets RLS.** If you create a migration, include the RLS policy. No exceptions.

5. **Shared code goes in `packages/engine/`.** If logic is used by more than one app, extract it into the shared package.

6. **Validate at all three layers.** Client Zod, Hono Zod, Postgres constraints. Missing any layer is a bug.

7. **Use TanStack Router loaders.** Never fetch data in `useEffect` on mount. Use route loaders for the primary data fetch.

8. **Skeleton screens are mandatory.** Every route needs a `pendingComponent`.

9. **Lazy-load all routes.** Only the root layout and auth shell load eagerly.

10. **Test engine code.** The `packages/engine/` package must have tests for all exported functions. Use Vitest.

11. **Arabic/RTL support.** All user-facing text must support both AR and EN. Use the existing font stack (Cairo + IBM Plex Sans Arabic + Poppins). Test RTL layout.

12. **Hard currency revenue.** Payment integrations must support SAR (Saudi) and USD. EGP is secondary.

---

## 12. Migration plan (existing apps)

### Priority 1: MajdHub → Vite + TanStack Router
- Already Vite + React. Swap react-router-dom for TanStack Router.
- Move from Lovable hosting to CF Pages.
- Effort: ~2 hours.

### Priority 2: Mizan → Vite (strip Next.js)
- Remove Next.js. Add Vite config. Add TanStack Router.
- Zustand + localStorage stays as-is.
- Deploy to CF Pages.
- Effort: ~4 hours.

### Priority 3: Company-OS (Runa) → Vite + Hono
- Extract `middleware.ts` auth → client-side `useRequireAuth` hook.
- Extract `api/ai/draft` → Hono AI proxy worker.
- Extract `api/orgs/create` and `api/events/process` → Supabase Edge Functions or Hono routes.
- Convert to Vite SPA. Deploy frontend to CF Pages, API to CF Workers.
- Clean up dead CF migration artifacts (`cf-*.mjs` files).
- Effort: ~2-3 days.

### Priority 4: Solopreneur-OS → Restart with new stack
- 1 commit scaffold. Not worth migrating. Start fresh with the template.
- Clarify scope vs Company-OS before building.
- Effort: ~1 day for scaffold.

### Priority 5: Majd — No migration needed
- Already Expo + React Native. Stack is correct.
- Extract admin dashboard to its own Vite SPA.
- Add CI/CD via EAS Build + GitHub Actions.
- Effort: ~3 hours for CI/CD setup.

---

*Last updated: April 2026. This document supersedes all prior technical decisions in individual repo READMEs, STACK.md files, and conversation history.*
