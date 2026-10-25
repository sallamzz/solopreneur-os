/**
 * Task complexity tiers used to route to the appropriate model.
 *
 * - low:    Simple retrieval, classification, formatting, summarization of short text
 *           → routes to Haiku (cheap, fast, high-volume)
 * - medium: Multi-step reasoning, moderate generation, code snippets
 *           → routes to Haiku with fallback to Sonnet
 * - high:   Complex reasoning, long-form generation, architecture decisions, planning
 *           → routes to Sonnet (powerful, more expensive)
 */
export type TaskComplexity = "low" | "medium" | "high";

export type ModelTier = "haiku" | "sonnet";

export interface RoutingDecision {
  model: string;
  tier: ModelTier;
  reason: string;
}

export interface AIMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AIRequest {
  messages: AIMessage[];
  complexity: TaskComplexity;
  maxTokens?: number;
  systemPrompt?: string;
}

export interface AIResponse {
  content: string;
  model: string;
  tier: ModelTier;
  usage: {
    inputTokens: number;
    outputTokens: number;
  };
}
