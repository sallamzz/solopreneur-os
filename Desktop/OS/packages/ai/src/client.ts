/**
 * AI Client — wraps Anthropic SDK with model routing.
 *
 * Usage:
 *   import { chat } from "@solopreneur-os/ai";
 *
 *   const response = await chat({
 *     messages: [{ role: "user", content: "Summarize this invoice" }],
 *     complexity: "low",  // → Haiku
 *   });
 */
import Anthropic from "@anthropic-ai/sdk";
import { routeTask } from "./router";
import type { AIRequest, AIResponse } from "./types";

let _client: Anthropic | null = null;

function getClient(): Anthropic {
  if (!_client) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error("ANTHROPIC_API_KEY is not set");
    }
    _client = new Anthropic({ apiKey });
  }
  return _client;
}

export async function chat(request: AIRequest): Promise<AIResponse> {
  const { messages, complexity, maxTokens = 1024, systemPrompt } = request;
  const routing = routeTask(complexity);
  const client = getClient();

  const response = await client.messages.create({
    model: routing.model,
    max_tokens: maxTokens,
    ...(systemPrompt ? { system: systemPrompt } : {}),
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
  });

  const content = response.content
    .filter((block): block is Anthropic.TextBlock => block.type === "text")
    .map((block) => block.text)
    .join("");

  return {
    content,
    model: routing.model,
    tier: routing.tier,
    usage: {
      inputTokens: response.usage.input_tokens,
      outputTokens: response.usage.output_tokens,
    },
  };
}
