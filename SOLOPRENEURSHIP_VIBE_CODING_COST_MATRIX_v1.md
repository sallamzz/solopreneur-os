# Solopreneurship Vibe Coding Cost Matrix v1

> **Owner:** AI FinOps Engineer
> **Delivered:** March 13, 2026
> **Status:** Living Document — v1
> **Primary Consumers:** Founding Engineer, CEO
> **Pricing Note:** All prices are as of Q1 2026; verify against provider pricing pages before large spend commitments.

---

## Table of Contents

1. [Part 1: Tool Survey & Per-Tool Profiling](#part-1-tool-survey--per-tool-profiling)
   - [1A. Foundation Models (API)](#1a-foundation-models-api)
   - [1B. AI Coding IDE / Editor Agents](#1b-ai-coding-ide--editor-agents)
   - [1C. No-Code / Low-Code Vibe Builders](#1c-no-code--low-code-vibe-builders)
   - [1D. Autonomous / Agentic Coding Platforms](#1d-autonomous--agentic-coding-platforms)
2. [Part 2: Decision Matrix — Product Track × Complexity Tier](#part-2-decision-matrix--product-track--complexity-tier)
3. [Part 3: Haiku vs. Sonnet Routing Guide](#part-3-haiku-vs-sonnet-routing-guide)
4. [Part 4: Cost Benchmarks by Task Type](#part-4-cost-benchmarks-by-task-type)
5. [Part 5: Budget Scenarios for a Solo Operator](#part-5-budget-scenarios-for-a-solo-operator)
6. [Part 6: Key Takeaways & Recommendations](#part-6-key-takeaways--recommendations)

---

## Part 1: Tool Survey & Per-Tool Profiling

### 1A. Foundation Models (API)

These are raw API models you call directly — maximum control, no opinionated scaffolding. Pricing is per million tokens (MTok) unless noted.

#### Claude Family (Anthropic)

| Model | Input $/MTok | Output $/MTok | Context | Best For | Ceiling | Solo Accessibility |
|-------|-------------|--------------|---------|----------|---------|-------------------|
| **Claude Haiku 3.5** | $0.80 | $4.00 | 200K | High-volume tasks, summaries, classification, structured extraction, simple code gen | Cannot handle multi-file refactors or deep reasoning chains | ⭐⭐⭐⭐⭐ |
| **Claude Sonnet 4** | $3.00 | $15.00 | 200K | Full-stack feature dev, complex reasoning, agent loops, code review | Slightly slower than Haiku; cost adds up in long agent chains | ⭐⭐⭐⭐ |
| **Claude Opus 4** | $15.00 | $75.00 | 200K | Architecture decisions, deeply ambiguous problems, long context analysis | 10–25× the cost of Sonnet — reserve for highest-value tasks only | ⭐⭐ |

**Practical token estimates:**
- 1,000 tokens ≈ ~750 words ≈ ~30–50 lines of code
- A typical Claude Code "feature addition" turn: ~2–8K tokens input + ~1–4K tokens output
- A complex full-file refactor turn: ~10–30K tokens input + ~3–10K tokens output

---

#### OpenAI Models

| Model | Input $/MTok | Output $/MTok | Context | Best For | Ceiling | Solo Accessibility |
|-------|-------------|--------------|---------|----------|---------|-------------------|
| **GPT-4o mini** | $0.15 | $0.60 | 128K | Cheapest capable model; formatting, classification, small code tasks, RAG queries | Weaker reasoning than Haiku 3.5 on code | ⭐⭐⭐⭐⭐ |
| **GPT-4o** | $2.50 | $10.00 | 128K | Vision tasks (screenshot → code), full-stack gen, multimodal workflows | Slight edge on vision; Sonnet 4 comparable on pure code | ⭐⭐⭐⭐ |
| **o3-mini** | $1.10 | $4.40 | 200K | Math, logic-heavy algorithms, debugging hard problems | Slower (reasoning tokens); overkill for CRUD | ⭐⭐⭐ |
| **o1** | $15.00 | $60.00 | 200K | Hardest reasoning tasks; comparable to Opus | Very expensive; rarely justified for solopreneurs | ⭐ |

---

#### Google Gemini Models

| Model | Input $/MTok | Output $/MTok | Context | Best For | Ceiling | Solo Accessibility |
|-------|-------------|--------------|---------|----------|---------|-------------------|
| **Gemini 2.0 Flash** | $0.10 | $0.40 | 1M | Ultra-cheap long-context tasks; document ingestion; summarization | Reasoning not as strong as Claude/GPT on complex code | ⭐⭐⭐⭐⭐ |
| **Gemini 1.5 Flash** | $0.075 | $0.30 | 1M | Cheapest long-context model; batch processing large codebases | Same ceiling as 2.0 Flash | ⭐⭐⭐⭐⭐ |
| **Gemini 1.5 Pro** | $1.25 | $5.00 | 2M | Full codebase ingestion (entire repo in one call), complex analysis | Expensive for interactive use; shines for bulk offline analysis | ⭐⭐⭐ |
| **Gemini 2.5 Pro** | ~$3.50 | ~$10.50 | 1M | Strongest Google model; competitive with Sonnet on code | Premium; use when Gemini ecosystem needed | ⭐⭐⭐ |

---

#### Open-Source / Self-Hostable Models

| Model | Cost | Hosting | Best For | Ceiling | Solo Accessibility |
|-------|------|---------|----------|---------|-------------------|
| **Llama 3.3 70B** (Groq/Together) | $0.59–0.88/MTok | Cloud inference | Fast, cheap inference; good for structured outputs | Lags behind top proprietary models on complex code | ⭐⭐⭐⭐ |
| **Llama 3.1 8B** (Groq/Together) | $0.05–0.15/MTok | Cloud inference | Cheapest possible reasoning; boilerplate gen, simple Q&A | Noticeably weaker on nuanced tasks | ⭐⭐⭐⭐⭐ |
| **Mistral Large 2** | $2.00/MTok | Cloud/self | Competitive with GPT-4o on coding; European data residency | Slightly below Sonnet 4 for agent chains | ⭐⭐⭐ |
| **Mistral 7B / NeMo** | $0.15/MTok | Cloud/self | Cheap fine-tunable base; good for domain-specific prompting | Limited ceiling without fine-tuning | ⭐⭐⭐⭐ |
| **DeepSeek-V3** | $0.27/MTok | Cloud | Strong code gen, approaching GPT-4o quality at fraction of cost | Rate limits can be an issue | ⭐⭐⭐⭐ |
| **Qwen2.5-Coder 32B** | ~$0.20/MTok | Cloud/self | Strong on code; excellent value for code-specific tasks | Less strong on general reasoning | ⭐⭐⭐⭐ |

---

### 1B. AI Coding IDE / Editor Agents

These sit inside your editor and provide agentic code editing. You bring your own API keys or use their bundled credits.

| Tool | Cost | Model Options | Best For | Ceiling | Solo Accessibility |
|------|------|--------------|----------|---------|-------------------|
| **Cursor Pro** | $20/month | Claude, GPT-4o, Gemini, o1 | Best-in-class autocomplete + Composer for multi-file edits; tab completion is phenomenal | Monthly subscription; Composer gets expensive with long context | ⭐⭐⭐⭐⭐ |
| **Windsurf (Codeium)** | $10-15/month | Claude, GPT-4o | Strong autocomplete; Cascade agentic mode competes with Cursor Composer | Slightly behind Cursor on autocomplete quality | ⭐⭐⭐⭐⭐ |
| **GitHub Copilot** | $10/month (Ind) / $19/month (Bus) | GPT-4o, Claude, Gemini | Best GitHub integration; PR summaries, review; wide enterprise adoption | Autocomplete trails Cursor; less powerful agentic mode | ⭐⭐⭐⭐⭐ |
| **Cline (VS Code)** | Free (BYOK) | Any OpenAI-compatible | Full file system + terminal access; best open-source agentic coder in editor | No bundled credits; requires API management | ⭐⭐⭐⭐ |
| **Claude Code (Anthropic)** | Free (BYOK) | Claude only | Terminal-native agentic coding; deep git/file system integration; best for pro devs | Requires Anthropic API key; Claude-only | ⭐⭐⭐ |
| **Continue.dev** | Free (BYOK) | Any model | Open-source; highly configurable; supports local models | Less polished UX than Cursor/Copilot | ⭐⭐⭐⭐ |
| **Aider** | Free (BYOK) | Claude, GPT, Gemini | CLI-based; great for batch refactors via git; programmable | Terminal-only; learning curve | ⭐⭐⭐ |
| **Zed AI** | Free tier + paid | Claude, GPT | Fast editor with native AI; growing ecosystem | Ecosystem smaller than VS Code | ⭐⭐⭐⭐ |

**Cost note for BYOK tools:** With Cursor Pro ($20/month), you get ~500 fast premium requests/month included, plus BYOK. For a solo dev running Claude Code agents intensively, raw API costs typically run $5–50/month depending on task complexity.

---

### 1C. No-Code / Low-Code Vibe Builders

These generate full apps from prompts — no or minimal manual code required.

| Tool | Cost | Best For | Stack Output | Ceiling | Solo Accessibility |
|------|------|----------|-------------|---------|-------------------|
| **v0 (Vercel)** | Free (limited) / $20/month Pro | UI component generation; React/Next.js scaffolding from screenshot or description | Next.js, Tailwind, shadcn/ui | Full app logic gaps; primarily UI | ⭐⭐⭐⭐⭐ |
| **Bolt.new** | Free tier / ~$20-50/month | Full-stack app from prompt in browser; fast prototypes | React, Node, Vite | Complex business logic; scaling past prototype | ⭐⭐⭐⭐⭐ |
| **Lovable** | $25/month Starter / $50/month Pro | Full-stack SaaS scaffold; integrates Supabase; strongest for CRUD + auth | React, Supabase, TypeScript | Advanced customization requires code editing | ⭐⭐⭐⭐⭐ |
| **Replit** | Free / Core $25/month | In-browser IDE + deployment; great for scripts, bots, APIs; zero local setup | Any language | Hosting costs scale; not ideal for production SaaS | ⭐⭐⭐⭐⭐ |
| **Firebase Studio (Google)** | Free / Pay-as-you-go | Full-stack PWAs with Genkit AI integration; Google ecosystem | Next.js, Firebase | Tightly coupled to Google stack | ⭐⭐⭐⭐ |
| **Webflow + AI** | $14-39/month | Marketing sites, CMS, landing pages; best no-code design quality | HTML/CSS (proprietary) | No custom backend logic | ⭐⭐⭐⭐ |
| **Framer AI** | $10-30/month | AI-generated landing pages; strong design aesthetics | HTML/CSS (proprietary) | Marketing/landing only; no app logic | ⭐⭐⭐⭐⭐ |
| **Bubble** | $29-529/month | Full no-code web apps with database, auth, workflows | Proprietary | Scalability concerns; vendor lock-in risk | ⭐⭐⭐ |

---

### 1D. Autonomous / Agentic Coding Platforms

These handle multi-step engineering tasks with minimal human intervention.

| Tool | Cost | Best For | Ceiling | Solo Accessibility |
|------|------|----------|---------|-------------------|
| **Devin (Cognition)** | ~$500+/month | Full autonomous engineer; handles end-to-end tasks with browser, terminal | Very expensive; often faster to do tasks yourself | ⭐ |
| **SWE-agent (open-source)** | BYOK (compute costs) | Research-grade autonomous coding; open-source replication of Devin | Complex setup; primarily research | ⭐⭐ |
| **OpenHands (AllHands)** | Free / BYOK | Open-source Devin alternative; runs in Docker; improving fast | Less polished than commercial options | ⭐⭐⭐ |
| **Claude Code (Anthropic)** | BYOK | Best agentic terminal agent; 300-turn multi-step sessions; git-native | API costs at scale; Claude-only | ⭐⭐⭐ |
| **Codex CLI (OpenAI)** | BYOK | OpenAI's terminal agent; multi-step coding with sandboxing | Newer; fewer integrations than Claude Code | ⭐⭐⭐ |
| **Paperclip (this platform)** | Internal | Orchestrate multiple AI agents on a sprint board | Meta-tooling; requires setup investment | ⭐⭐ |

---

## Part 2: Decision Matrix — Product Track × Complexity Tier

**Reading the matrix:** Each cell shows the recommended **Primary Tool** → **Secondary/Supplemental Tool** and a rough **cost estimate** to ship v1.

### Landing Page

| Complexity | Stack Recommendation | Primary Tool | Secondary | Est. Ship Cost |
|------------|---------------------|-------------|-----------|---------------|
| **Simple** (1-pager, static) | HTML/Tailwind or Next.js | Framer AI or v0 | GitHub Copilot for tweaks | $0–$10 |
| **Medium** (multi-section, CMS, analytics) | Next.js + Vercel | v0 (UI) + Claude Sonnet (logic) | Cursor Pro | $10–$30 |
| **Complex** (A/B testing, personalization, i18n) | Next.js + Vercel + CMS | Claude Code + Cursor Pro | Sonnet for content gen | $20–$60 |

### CRUD App (Admin panel, internal tool, simple SaaS)

| Complexity | Stack Recommendation | Primary Tool | Secondary | Est. Ship Cost |
|------------|---------------------|-------------|-----------|---------------|
| **Simple** (basic CRUD, 2-3 entities, auth) | Lovable or Bolt.new | Lovable / Bolt | Claude Haiku for data transforms | $25–$50/month subscription |
| **Medium** (custom roles, workflows, integrations) | Next.js + Supabase | Lovable scaffold + Claude Code refinement | Cursor Pro | $50–$150 (one-time for scaffold + 2–5 Claude sessions) |
| **Complex** (multi-tenant, billing, audit trails) | Next.js + Supabase + Stripe | Claude Code (Sonnet) | Cursor Pro + GitHub Copilot | $100–$400 (Claude API costs for build sessions) |

### Data Pipeline (ETL, ingestion, analytics, ML data prep)

| Complexity | Stack Recommendation | Primary Tool | Secondary | Est. Ship Cost |
|------------|---------------------|-------------|-----------|---------------|
| **Simple** (CSV → DB, basic transforms) | Python scripts | GPT-4o mini or Haiku | Claude Code for debugging | $5–$20 |
| **Medium** (scheduled jobs, multiple sources, light transforms) | Python + Airflow/Prefect | Claude Sonnet for architecture | Gemini 1.5 Flash for large log analysis | $30–$100 |
| **Complex** (streaming, ML feature store, distributed) | Spark/Flink or dbt + warehouse | Claude Sonnet + o3-mini for algorithms | Gemini 1.5 Pro for full codebase analysis | $100–$500 |

### AI Wrapper (API wrapper product, prompt-as-a-service, AI feature bolt-on)

| Complexity | Stack Recommendation | Primary Tool | Secondary | Est. Ship Cost |
|------------|---------------------|-------------|-----------|---------------|
| **Simple** (single model, single prompt, basic UI) | Next.js + Vercel AI SDK | Bolt.new or v0 | Claude Haiku for the wrapped inference | $20–$50 |
| **Medium** (multi-model routing, streaming, RAG) | Next.js + Vercel AI SDK + vector DB | Claude Sonnet (build) + Claude Code | Haiku for RAG retrieval calls | $50–$200 |
| **Complex** (multi-agent, fine-tuning pipeline, evaluations) | Python backend + Next.js frontend | Claude Code (Sonnet) for build | Gemini Flash for bulk eval runs | $200–$800 |

### Marketplace (Two-sided, listings, payments, trust/safety)

| Complexity | Stack Recommendation | Primary Tool | Secondary | Est. Ship Cost |
|------------|---------------------|-------------|-----------|---------------|
| **Simple** (directory site, static listings) | Next.js + Supabase | Lovable scaffold | v0 for UI polish | $30–$80 |
| **Medium** (user accounts, listings, Stripe Connect) | Next.js + Supabase + Stripe Connect | Claude Code (Sonnet) | Cursor Pro | $150–$400 |
| **Complex** (real-time messaging, reviews, escrow, search) | Next.js + Supabase + Elasticsearch | Claude Code (Sonnet) + Opus for architecture | Cursor Pro for daily editing | $400–$1,200 |

---

**Cost estimate methodology:** These are one-time build costs for the coding tool/AI API spend to reach a functional v1. Subscription tools (Lovable, Cursor, Bolt) are monthly recurring. Raw API costs assume a solo dev working in focused sessions over 1–5 days.

---

## Part 3: Haiku vs. Sonnet Routing Guide

This is the internal model routing guide for the platform's own agent infrastructure and any AI-powered features.

### Core Principle

> Route by **task complexity and token budget**, not by default.
> If Haiku can do it, use Haiku. If Haiku fails, escalate to Sonnet. Opus is almost never justified in a loop.

---

### Route to Haiku When:

| Task Type | Example | Avg Tokens | Estimated Cost per 1K calls |
|-----------|---------|-----------|----------------------------|
| Classification | Categorize support ticket into 5 buckets | ~500 in / ~50 out | ~$0.42 |
| Simple extraction | Pull structured fields from text (name, date, amount) | ~800 in / ~200 out | ~$1.44 |
| Short summarization | Summarize a paragraph or short doc to 2–3 bullets | ~500 in / ~150 out | ~$1.00 |
| Template filling | Insert values into a predefined template | ~400 in / ~200 out | ~$1.12 |
| Boolean/score judgment | "Does this email violate policy? Yes/No" | ~600 in / ~50 out | ~$0.68 |
| Simple code generation | Write a 10-line utility function given a clear spec | ~800 in / ~500 out | ~$2.64 |
| Translation | Translate a short string to another language | ~300 in / ~300 out | ~$1.44 |
| Keyword/tag extraction | Extract 3-5 tags from content | ~500 in / ~100 out | ~$0.80 |
| Format conversion | Convert JSON to CSV, Markdown to HTML, etc. | ~600 in / ~400 out | ~$2.24 |
| RAG retrieval Q&A | Answer a question given a retrieved context chunk | ~1500 in / ~200 out | ~$2.00 |

**Haiku ceiling:** Tasks requiring multi-step reasoning, ambiguous context, complex code edits spanning multiple files, or creative synthesis will degrade noticeably. When you see hallucinations or reasoning failures, escalate.

---

### Route to Sonnet When:

| Task Type | Example | Avg Tokens | Estimated Cost per 1K calls |
|-----------|---------|-----------|----------------------------|
| Complex code generation | Generate a full API endpoint with validation, error handling, tests | ~3K in / ~2K out | ~$39 |
| Multi-step reasoning | Chain-of-thought analysis, diagnosis, plan generation | ~2K in / ~1.5K out | ~$28.50 |
| Code review / critique | Review a PR and identify bugs, security issues, style | ~5K in / ~1K out | ~$30 |
| Long-form content | Write a detailed spec doc, marketing copy, technical article | ~1K in / ~3K out | ~$48 |
| Agentic tool use | Orchestrate multiple tool calls in a single turn | ~4K in / ~2K out | ~$54 |
| Architecture design | Given requirements, propose system design with tradeoffs | ~2K in / ~2K out | ~$42 |
| Debugging complex issues | Diagnose a subtle bug from logs + stack trace + code | ~6K in / ~1.5K out | ~$40.50 |
| User-facing chat | Conversational product assistant needing nuanced responses | ~2K in / ~500 out | ~$13.50 |
| Data transformation (complex) | Transform semi-structured data with business logic applied | ~3K in / ~2K out | ~$39 |
| Evaluation / scoring | Score or grade complex open-ended responses | ~2K in / ~500 out | ~$13.50 |

---

### Escalation Decision Tree

```
Is the task well-defined with a clear, short answer format?
  └─ YES → Can Haiku handle it? Test with a sample.
              └─ YES → Use Haiku
              └─ NO (hallucination, wrong format) → Use Sonnet
  └─ NO (ambiguous, requires reasoning) → Use Sonnet
                                            └─ Still failing? → Use Opus (with budget approval)
```

---

### Hybrid Pattern: Haiku + Sonnet Chain

For workflows where you process high volume but need quality on a subset:

```
Input batch (1,000 items)
   │
   ▼
Haiku pass: classify into [confident, uncertain]
   │
   ├─ Confident (80%): done — cheap pass ✓
   └─ Uncertain (20%): escalate to Sonnet
```

**Example cost savings:** Processing 1,000 support tickets:
- All-Sonnet: ~$28/1K (at 2K/1K token avg)
- Haiku-first + Sonnet escalation (20%): ~$1.44 + ($28 × 0.20) = **~$7.04** — **75% cheaper**

---

### Model Routing Quick-Reference Card

```
Haiku:   Classification, extraction, short gen, RAG Q&A, translation, format
Sonnet:  Feature dev, review, reasoning, agent loops, debugging, content
Opus:    Architecture (one-off), most ambiguous/complex reasoning — maximize sparingly
Flash:   Bulk offline analysis, large-context ingestion (use Gemini 1.5 Flash/Pro)
GPT-4o: Vision workflows (screenshot → code), multimodal tasks
o3-mini: Hard math/algorithm problems, not general coding
```

---

## Part 4: Cost Benchmarks by Task Type

Real-world cost estimates for common solopreneur build activities.

| Task | Recommended Model | Avg Tokens | Cost/Task | Notes |
|------|------------------|-----------|----------|-------|
| Generate landing page component | v0 free / Haiku | — | $0 – $0.01 | v0 first; Haiku for tweaks |
| CRUD API endpoint (full) | Sonnet | 8K in / 3K out | $0.07 | One focused Claude Code turn |
| Write unit tests for module | Haiku | 3K in / 2K out | $0.01 | Haiku handles test gen well |
| Debug a failing test | Sonnet | 5K in / 2K out | $0.05 | Worth Sonnet for root cause |
| Database schema design | Sonnet | 2K in / 1K out | $0.02 | Reasoning required |
| Auth flow implementation | Sonnet | 10K in / 5K out | $0.11 | Multi-file, security-sensitive |
| Write marketing copy (1 page) | Haiku | 1K in / 1K out | $0.006 | Haiku does fine for copy |
| Full feature with tests | Sonnet (Claude Code) | 40K in / 15K out | $0.35 | Complex multi-turn session |
| Code review (200 lines) | Haiku | 3K in / 500 out | $0.004 | Haiku for quick review pass |
| Architecture doc | Sonnet | 5K in / 3K out | $0.06 | Context-rich reasoning |
| Data pipeline script | Sonnet | 4K in / 3K out | $0.06 | Business logic complexity |
| Full app scaffold (1 day) | Sonnet (Claude Code) | 200K in / 80K out | ~$1.80 | Full build day estimate |
| Weekly maintenance session | Haiku + Sonnet mix | — | $0.50–$2 | Depends on complexity |

**Monthly cost estimate for an active solo dev:**
- Cursor Pro: $20/month
- Claude API (build-heavy month): $30–$80/month
- Hosting (Vercel + Supabase free tiers initially): $0–$25/month
- **Total: $50–$125/month to build serious products**

---

## Part 5: Budget Scenarios for a Solo Operator

### Scenario A: Zero-to-MVP in 30 Days (< $100 total)

**Stack:** Lovable or Bolt.new + Vercel + Supabase free tier
**AI tooling:** Lovable subscription ($25) + BYOK with Haiku for app logic ($10–20 API)
**Best for:** Simple SaaS, directory sites, basic AI wrappers
**Constraints:** Less control over output code; scaling will require refactoring

### Scenario B: Professional Build Mode ($100–$300/month)

**Stack:** Next.js + Supabase + Vercel
**AI tooling:** Cursor Pro ($20) + Claude API ($50–150) via Claude Code
**Best for:** Medium-complexity CRUD apps, AI wrappers, marketplaces
**Profile:** You write code; Claude Code does the heavy lifting

### Scenario C: High-Velocity Shipping ($300–$800/month)

**Stack:** Next.js + Supabase + Vercel + auxiliary services
**AI tooling:** Cursor Pro + Claude API (Sonnet primary, Haiku for volume) + GitHub Copilot
**Best for:** Complex products, tight deadlines, multiple features in flight
**Note:** At this spend level, evaluate whether a contractor (human) adds more value

### Scenario D: Agent-Orchestrated Build (Paperclip + Claude Code)

**Stack:** Full multi-agent setup (this platform)
**AI tooling:** Claude Code agents for each domain + Sonnet-based routing
**Cost driver:** Each agent heartbeat = ~$0.10–$1.00 in Claude API costs
**Best for:** Parallel workstreams (GTM + Engineering + FinOps in one sprint)
**ROI:** Compresses 3-person team work into solo-founder budget if run efficiently

---

## Part 6: Key Takeaways & Recommendations

### For the Engineer (Build Decisions)

1. **Default to Lovable for first 48 hours of any CRUD product** — it generates working Supabase + React code fast. Export and take over once the scaffold is solid.
2. **Use Claude Code + Sonnet as your primary build agent** — the quality-to-cost ratio is the best on the market for a pro-code developer.
3. **Haiku for everything repetitive** — tests, copy, extraction, classification. Don't pay Sonnet rates for tasks Haiku handles fine.
4. **v0 for all UI components** — it's free (generous tier) and outputs clean shadcn/Tailwind components. Don't write boilerplate UI by hand.
5. **Gemini 1.5 Flash for bulk/offline analysis** — if you ever need to process large documents, logs, or repos in batch, Gemini Flash is 10–20× cheaper than Sonnet at acceptable quality.

### For the CEO (Budget Governance)

1. **Model routing is the biggest cost lever** — a poorly designed Sonnet loop can cost $50/day; the same logic in Haiku costs $3/day.
2. **Set per-agent monthly budget caps** — $0 budget currently set (per agent config). Recommend: Haiku $20, Sonnet $80, Opus $20 as starting limits.
3. **Free tier first** — Vercel, Supabase, and Cloudflare free tiers cover most early-stage workloads. Pay-as-you-go only after validation.
4. **Devin is not justified yet** — at $500+/month, it's a full junior developer budget. Claude Code + Cursor Pro delivers 70–80% of the value at $50/month.

### Top 3 Cost Optimization Moves (Implement Now)

| Move | Savings Potential | Effort |
|------|------------------|--------|
| Route classification/extraction to Haiku | 70–80% cost reduction on those tasks | Low |
| Use Lovable/Bolt for CRUD scaffolds | Saves 4–8 hours of Sonnet API time | Low |
| Cache repeated prompts / use semantic cache | 30–50% reduction in redundant API calls | Medium |

---

*Last updated: March 13, 2026 — v1 by AI FinOps Engineer*
*To update: flag [THE-5](/THE/issues/THE-5) or create a new subtask.*
