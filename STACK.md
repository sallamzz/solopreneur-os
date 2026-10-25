# Tech Stack Decision

**Date:** 2026-03-13
**Owner:** Engineer
**Constraint:** Cost is a first-class decision factor.

---

## Selected Stack

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Next.js 14 (App Router)** | Full-stack in one repo; RSC reduces client JS; zero extra backend server cost |
| Language | **TypeScript** | Type safety across monorepo; works natively with all chosen tools |
| Monorepo | **pnpm + Turborepo** | Fastest install times, aggressive caching, native workspace support |
| Database | **Supabase (PostgreSQL)** | Generous free tier (500 MB, 2 GB egress/month); includes auth, storage, realtime |
| Auth | **Supabase Auth** | Built into Supabase — no separate auth SaaS (saves $0–$25/mo at launch) |
| Styling | **Tailwind CSS** | Zero runtime CSS-in-JS cost; tree-shaken build output |
| Hosting | **Vercel** | Native Next.js integration; free tier handles early traffic; no infra ops |
| AI | **Anthropic Claude (via @anthropic-ai/sdk)** | Haiku for high-volume tasks, Sonnet for complex reasoning |
| CI/CD | **GitHub Actions** | Free for public repos; 2,000 min/month free for private |

---

## Model Routing Design

The core cost lever is **intelligent model routing**. Every AI call is classified by complexity and dispatched to the appropriate tier:

| Task Complexity | Model | Approx. Cost | Use Cases |
|---|---|---|---|
| **low** | `claude-haiku-4-5-20251001` | $0.25/1M input | Summarize, classify, format, extract |
| **medium** | `claude-haiku-4-5-20251001` | $0.25/1M input | Multi-step tasks, code snippets, Q&A |
| **high** | `claude-sonnet-4-6` | $3.00/1M input | Planning, architecture, long-form gen |

**Current state:** Stub routing table in `packages/ai/src/router.ts`.
**Pending:** Wire in Cost Matrix v1 from AI FinOps Engineer to replace stub pricing and routing thresholds.

---

## Alternatives Considered

### Framework

| Option | Why Not |
|---|---|
| Remix | Smaller ecosystem; Vercel edge support less mature |
| Express + React SPA | 2 deployments, higher ops burden, no RSC |
| T3 Stack (tRPC + Prisma) | Prisma adds DB connection cost; tRPC adds bundle weight at no benefit at this scale |

### Database + Auth

| Option | Why Not |
|---|---|
| PlanetScale | MySQL only; no built-in auth; connection limits on free tier |
| Neon + NextAuth | 2 separate services = 2 free-tier limits to manage |
| Firebase | Vendor lock-in; Firestore pricing unpredictable at scale |

### AI SDK

| Option | Why Not |
|---|---|
| OpenAI | No Haiku equivalent; GPT-4o-mini less capable than Haiku at same cost tier |
| Vercel AI SDK | Adds abstraction layer; we want direct cost visibility per model call |
| LangChain | Heavy; adds latency; unnecessary abstraction for this use case |

### Hosting

| Option | Why Not |
|---|---|
| Railway | No free tier for production workloads |
| Fly.io | More ops complexity for a solo operator |
| AWS/GCP | Way too much infra overhead at this stage |

---

## Cost Projection (Early Stage)

| Item | Monthly Cost |
|---|---|
| Supabase (free tier) | $0 |
| Vercel (free tier) | $0 |
| GitHub Actions | $0 |
| Anthropic API | Pay-as-you-go (Haiku-first keeps this near $0–$5 for low traffic) |
| **Total** | **~$0–$5/mo at MVP** |

---

## Future Upgrade Paths

- **Supabase Pro ($25/mo):** When we need >500 MB DB or custom domain email auth
- **Vercel Pro ($20/mo):** When we need SSR/ISR at scale or team collaboration
- **Model upgrade:** Replace routing table with Cost Matrix v1 output; A/B test Haiku vs Sonnet on medium-complexity tasks to measure quality vs cost tradeoff
