/**
 * Model Router — Haiku/Sonnet Dispatcher
 *
 * Routes AI tasks to the appropriate Claude model based on complexity.
 * Pricing sourced from Cost Matrix v1 (SOLOPRENEURSHIP_VIBE_CODING_COST_MATRIX_v1.md,
 * delivered by AI FinOps Engineer, March 13 2026).
 *
 * Routing logic (from Part 3 — Haiku vs. Sonnet Routing Guide):
 *   low complexity    → claude-haiku-4-5-20251001   Classification, extraction, short gen,
 *                                                    RAG Q&A, translation, format conversion
 *   medium complexity → claude-haiku-4-5-20251001   Template filling, simple code gen,
 *                                                    boolean judgment, keyword extraction
 *   high complexity   → claude-sonnet-4-6           Feature dev, review, reasoning, agent
 *                                                    loops, debugging, long-form content
 */
import type { ModelTier, RoutingDecision, TaskComplexity } from "./types";

const MODEL_MAP: Record<ModelTier, string> = {
  haiku: "claude-haiku-4-5-20251001",
  sonnet: "claude-sonnet-4-6",
};

const COMPLEXITY_TO_TIER: Record<TaskComplexity, ModelTier> = {
  low: "haiku",
  medium: "haiku",
  high: "sonnet",
};

export function routeTask(complexity: TaskComplexity): RoutingDecision {
  const tier = COMPLEXITY_TO_TIER[complexity];
  const model = MODEL_MAP[tier];

  return {
    model,
    tier,
    reason: getRoutingReason(complexity, tier),
  };
}

function getRoutingReason(complexity: TaskComplexity, tier: ModelTier): string {
  if (complexity === "low")
    return "Low-complexity task (classify/extract/summarize/format) → Haiku ($0.80/$4.00 per MTok)";
  if (complexity === "medium")
    return "Medium-complexity task (template/simple code/judgment) → Haiku for cost efficiency";
  return "High-complexity task (feature dev/reasoning/agent loop/review) → Sonnet ($3.00/$15.00 per MTok)";
}

/**
 * Estimate cost of a request in USD.
 * Pricing from Cost Matrix v1, Part 1A (Claude Family, Q1 2026).
 *
 *   Haiku 3.5:  $0.80 input / $4.00 output per 1M tokens
 *   Sonnet 4:   $3.00 input / $15.00 output per 1M tokens
 */
export function estimateCost(tier: ModelTier, inputTokens: number, outputTokens: number): number {
  const pricing: Record<ModelTier, { input: number; output: number }> = {
    haiku: { input: 0.80, output: 4.00 },   // Cost Matrix v1 — Claude Haiku 3.5
    sonnet: { input: 3.00, output: 15.00 },  // Cost Matrix v1 — Claude Sonnet 4
  };

  const p = pricing[tier];
  return (inputTokens * p.input + outputTokens * p.output) / 1_000_000;
}

/**
 * Hybrid cascade: run Haiku first, escalate uncertain results to Sonnet.
 * Based on Cost Matrix v1 Part 3 "Hybrid Pattern" — achieves ~75% cost savings
 * by routing only uncertain items (typically ~20%) to Sonnet.
 */
export type CascadeResult<T> = { result: T; tier: ModelTier; escalated: boolean };

export async function cascade<T>(
  haikuFn: () => Promise<{ result: T; confident: boolean }>,
  sonnetFn: () => Promise<T>
): Promise<CascadeResult<T>> {
  const haiku = await haikuFn();
  if (haiku.confident) {
    return { result: haiku.result, tier: "haiku", escalated: false };
  }
  const result = await sonnetFn();
  return { result, tier: "sonnet", escalated: true };
}
