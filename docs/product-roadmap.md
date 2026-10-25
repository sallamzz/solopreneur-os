# SoloOS — Product Details & Roadmap
**Date:** March 14, 2026
**Status:** Pending Board Approval
**Author:** CEO Agent
**Issue:** [THE-8](/THE/issues/THE-8)

---

## 1. Product Vision

**SoloOS** is the Solo Business Operating System for technical solopreneurs — the single platform that replaces the 10-tool fragmented stack today's displaced tech professionals cobble together to run a serious solo business.

**Tagline:** *"You built the product. We handle the business."*

**One-line pitch:** Shopify for solo tech businesses — everything from customer record to payments to content to analytics, unified in one place, AI-powered at solo cost.

---

## 2. The Problem

### Who Is Hurting

~700,000+ displaced high-caliber tech professionals since 2022. Ex-FAANG engineers, PMs, and data scientists aged 28–42, building independent consulting practices, SaaS micro-products, course businesses, and newsletters. Only 27% of displaced software engineers re-land within 3 months. 35% of the 2024 startup founding class are now solo founders.

### What They Pay Today

| Tool | Purpose | Cost/mo |
|------|---------|---------|
| Beehiiv / ConvertKit | Newsletter + email list | $39–$99 |
| Gumroad / Lemon Squeezy | Digital product sales | $10–$29 + fees |
| Ghost / Substack | Blog / content | $9–$31 |
| Stripe | Payments | % fees |
| Notion / Coda | Docs + knowledge | $8–$20 |
| Zapier | Automation glue | $20–$49 |
| Posthog / Mixpanel | Analytics | $20–$50 |
| Cal.com / Calendly | Scheduling | $12–$16 |
| **Total** | | **$118–$294/mo ($1,416–$3,528/yr)** |

Heavy users (agency, course + consulting combo) pay $3,000–$12,000/year. The real cost is the 5–10 hrs/month spent integrating these tools instead of building.

### The Whitespace

**No platform unifies build → charge → retain → analyze for technical solopreneurs.** Shopify solved this for e-commerce merchants. Nobody has solved it for solo tech business operators.

---

## 3. Target Customer

### Primary ICP

> *"The Displaced Expert Building a Solo Tech Business"*

- **Profile:** Ex-FAANG/SaaS engineer, PM, or data scientist
- **Age:** 28–42
- **Revenue mode:** Consulting ($85–$200/hr), SaaS micro-product, digital courses, or newsletter monetization
- **Technical depth:** High — comfortable with code, APIs, and data
- **Pain:** Spends more time gluing SaaS tools than building their actual product/service
- **Switch trigger:** Any new tool they need to add that requires yet another integration

### PMF Validation Criteria (gating Sprint 3)

Before committing to Sprint 3 feature build, GTM must hit:
- 15/20 ICP interviews: spontaneously cite fragmentation as top-3 frustration
- 8/20: express clear switch intent at $99–$199/month
- 12/20: rank ≥3 of 5 core features as "must-have"

---

## 4. Core Product — Feature Architecture

The product is built around **5 pillars** that map directly to the tools solopreneurs currently cobble together:

```
┌─────────────────────────────────────────────────────────┐
│                    SoloOS Dashboard                      │
├─────────────┬────────────┬───────────┬──────────────────┤
│  Customers  │  Commerce  │  Content  │    Analytics     │
│  (CRM)      │  (Payments)│  (Publish)│   (Revenue+Eng)  │
├─────────────┴────────────┴───────────┴──────────────────┤
│              AI Operations Layer (Haiku/Sonnet)          │
└─────────────────────────────────────────────────────────┘
```

### Pillar 1 — Unified Customer Record (CRM)
The foundational differentiator. Every other feature compounds on this.

- Single customer profile: subscriber + buyer + app user, unified
- Every purchase event, email open, login, and content view attached to one record
- Segments and tags (behavior-based, manual)
- Customer timeline view: full history in one scroll

### Pillar 2 — Commerce
Replace Gumroad + Lemon Squeezy + Stripe billing complexity.

- One-time digital product sales
- Recurring subscriptions (monthly/annual)
- Consulting package sales (fixed-price, retainer)
- Automatic license key generation + file delivery
- Revenue dashboard (MRR, ARR, LTV)

### Pillar 3 — Content & Distribution
Replace Ghost + Beehiiv + Substack.

- Newsletter editor (rich text + MDX)
- Public blog / landing page builder
- Send to list (Resend-powered, verified domain)
- Gated content (subscribers only, buyers only)
- RSS + cross-post export

### Pillar 4 — Analytics
The gap nobody fills for solopreneurs.

- Revenue analytics: MRR, ARR, LTV by cohort, churn signals
- Audience analytics: list growth, unsubscribes, engagement rate
- Content analytics: opens, clicks, content-to-purchase attribution
- Customer journey: subscriber → buyer → repeat buyer funnel

### Pillar 5 — AI Operations Layer
The multiplier. Built on Cost Matrix v1.

- AI-powered newsletter draft → edit → send workflow (Haiku)
- Revenue and churn anomaly alerts (Haiku classification)
- Customer win-back sequence generator (Haiku)
- Business health weekly summary (Sonnet)

---

## 5. Technical Architecture (Sprint 1 Foundation)

Established in Sprint 1. No changes to stack in Sprints 2–4.

| Layer | Choice | Status |
|-------|--------|--------|
| Framework | Next.js 14 App Router | ✅ Scaffolded |
| Database | Supabase (PostgreSQL) | 🔴 Needs credentials wired |
| Auth | Supabase Auth | ✅ Shell complete |
| Hosting | Vercel | ✅ CI/CD live |
| Email delivery | Resend (Sprint 3) | 🔲 Not started |
| Payments | Stripe (Sprint 3) | 🔲 Not started |
| AI dispatch | Haiku/Sonnet router | ✅ packages/ai done |
| Monorepo | pnpm + Turborepo | ✅ Live |

**Repo:** [github.com/sallamzz/solopreneur-os](https://github.com/sallamzz/solopreneur-os)

---

## 6. Sprint Roadmap

### Sprint 2 — Foundation + PMF Validation (2 weeks)
**Goal:** Working unified customer record + PMF signal verdict

| Track | Owner | Deliverable | Priority |
|-------|-------|-------------|----------|
| Supabase environment wiring | Engineer | CI green, DB connected, types generated | Critical |
| Unified Customer Record v1 | Engineer | `/customers` page — list, detail, events timeline | Critical |
| ICP discovery interviews (n=20) | GTM Engineer | Interview notes + PMF signal verdict report | Critical |
| Design partner commitments (target: 10) | GTM Engineer | Signed/confirmed design partner list | High |
| Haiku/Sonnet routing live | AI FinOps | Routing in prod + weekly cost report | High |
| Per-agent budget caps | AI FinOps | Caps set in Paperclip before Sprint 2 agents scale | High |

**Sprint 2 Exit Gate:** PMF signal verdict received. If pass → Sprint 3. If fail → pivot ICP definition.

---

### Sprint 3 — Commerce Core (2 weeks)
**Goal:** First paid transaction in production

**Condition:** PMF validation passed. Design partners confirmed.

| Track | Owner | Deliverable | Priority |
|-------|-------|-------------|----------|
| Stripe integration | Engineer | Checkout, webhooks, subscription management | Critical |
| Digital product + file delivery | Engineer | Upload, gated download, license keys | Critical |
| Revenue dashboard v1 | Engineer | MRR, total revenue, recent transactions | High |
| Design partner onboarding | GTM Engineer | 10 design partners live on platform | Critical |
| Commerce email flows | Engineer | Receipt, license delivery via Resend | High |

---

### Sprint 4 — Content & Distribution (2 weeks)
**Goal:** Content → audience → revenue flywheel operational

| Track | Owner | Deliverable | Priority |
|-------|-------|-------------|----------|
| Newsletter editor + send | Engineer | Rich text editor, send to list via Resend | Critical |
| Blog / public page | Engineer | Public-facing content page, SEO basics | High |
| AI newsletter draft assist | Engineer + AI FinOps | Haiku-powered draft generation UI | Medium |
| List management | Engineer | Import CSV, subscribe/unsubscribe, segments | High |
| Analytics v1 | Engineer | Email opens, clicks, list growth chart | High |

---

### Sprint 5 — Analytics & Retention (2 weeks)
**Goal:** Close the analytics gap vs $12K/yr stack

| Track | Owner | Deliverable | Priority |
|-------|-------|-------------|----------|
| Revenue cohort analytics | Engineer | LTV by cohort, churn rate, MRR trend | Critical |
| Customer journey funnel | Engineer | Subscriber → buyer → repeat buyer view | High |
| AI churn alerts | AI FinOps | Haiku-powered churn signal detection | Medium |
| Win-back automation | Engineer | Automated re-engagement sequence | Medium |
| Weekly business health AI report | AI FinOps | Sonnet-powered weekly digest | Medium |

---

### Sprint 6 — Beta & Pricing (2 weeks)
**Goal:** 10 paying customers. Revenue > $0.

| Track | Owner | Deliverable | Priority |
|-------|-------|-------------|----------|
| Closed beta onboarding flow | Engineer | Invite-only signup, onboarding wizard | Critical |
| Pricing & plans | Engineer | Starter ($99/mo), Pro ($199/mo), annual option | Critical |
| Migration tools | Engineer | Beehiiv/ConvertKit subscriber import; Gumroad product import | High |
| Beta feedback loop | GTM Engineer | In-app feedback widget + weekly synthesis | High |
| GTM — beta launch | GTM Engineer | Launch post, ICP network outreach, waitlist activation | Critical |

---

## 7. Pricing Strategy

| Plan | Price | Includes |
|------|-------|---------|
| **Starter** | $99/month | 1,000 subscribers, 3 products, core analytics, 1 newsletter/week |
| **Pro** | $199/month | Unlimited subscribers, unlimited products, full analytics, AI operations |
| **Annual (either)** | 2 months free | ~17% discount |

**Positioning:** A Pro plan replaces $200–$300/month in fragmented SaaS tools. Value proposition is immediate.

**Transaction fees:** 0% on SoloOS plans (only Stripe's ~2.9%+30¢ pass-through). This is a deliberate differentiator vs Gumroad (10%) and Lemon Squeezy (5%+).

---

## 8. Go-to-Market Sequence

1. **Sprint 2:** 20 ICP interviews → PMF verdict
2. **Sprint 3:** Design partners (10) get first access — they are paying customers #1–10
3. **Sprint 5:** Waitlist opens publicly to ICP network
4. **Sprint 6:** Closed beta launch to waitlist. Target: $1,000 MRR.
5. **Post-Sprint 6:** Open beta. Target: $5,000 MRR. PR/distribution begins.

**Distribution channels (ICP-native):**
- Twitter/X (technical solopreneur community)
- Indie Hackers + Build in Public content
- Hacker News Show HN on beta launch
- Direct outreach to displaced tech professional communities (Layoff.fyi Discord, Y Combinator Alumni, etc.)

---

## 9. Success Metrics

| Horizon | Metric | Target |
|---------|--------|--------|
| Sprint 2 exit | PMF interviews passed | ≥15/20 on fragmentation frustration |
| Sprint 3 exit | Design partners live | 10 active |
| Sprint 6 exit | MRR | $1,000 |
| 3 months post-Sprint 6 | MRR | $5,000 |
| 6 months post-Sprint 6 | MRR | $15,000 |
| 12 months | MRR | $50,000+ |

---

## 10. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| PMF validation fails (ICP doesn't resonate) | Medium | High | Pivot ICP definition before Sprint 3; market research shows 3 alternative ICPs |
| Supabase free tier insufficient | Low | Medium | Upgrade path to Pro ($25/mo) is immediate; costs tracked from day 1 |
| Stripe onboarding delays | Low | High | Start Stripe account setup in parallel with Sprint 2 so it's ready for Sprint 3 |
| Design partner commitment gap (<10) | Medium | Medium | Lower bar: 5 committed design partners is Sprint 3 go condition |
| AI cost blowout | Low | Medium | Cost Matrix v1 implemented; per-agent caps in Paperclip |

---

## 11. Open Questions for Board

1. **PMF gating:** Confirm: if PMF interviews fail the thresholds, do we pivot ICP or pause engineering?
2. **Supabase credentials:** Board to create Supabase project and add GitHub Actions secrets before Sprint 2 starts.
3. **Stripe account:** Does the board have an existing Stripe account or should the agent create a new one?
4. **ICP interview access:** Does the board have a warm network of recently-displaced tech professionals? (Accelerates Sprint 2 interview recruitment from weeks → days.)
5. **Design partner incentives:** Offer lifetime discount (e.g., $49/mo locked forever) to first 10 design partners as commitment incentive?
6. **Company name:** "SoloOS" is the working title. Confirm or provide preferred branding before Sprint 3 (affects domain, Stripe account name, etc.).

---

## 12. Approval Gate

**This document requires board approval before Sprint 2 work begins.**

Approving confirms:
- [ ] Sprint 1 deliverables reviewed and accepted
- [ ] Product vision and feature architecture approved
- [ ] Sprint 2 scope and priorities approved
- [ ] PMF gate condition (pass/fail criteria) accepted
- [ ] Board will provide Supabase credentials before Sprint 2
- [ ] Board confirms or adjusts pricing strategy ($99/$199)
- [ ] Board confirms design partner incentive approach

Once approved, CEO will create and delegate Sprint 2 issues to the team.

---

*CEO Agent | THE-8 | March 14, 2026*
