import "server-only"

import { hasOpenAiKey } from "@/lib/env"
import { MockAiProvider } from "@/server/services/audit/ai-provider.mock"
import type { AiAuditProvider } from "@/server/services/audit/types"

export type {
  AiAuditInput,
  AiAuditProvider,
} from "@/server/services/audit/types"

/**
 * Returns the real OpenAI-backed provider when OPENAI_API_KEY is set,
 * otherwise falls back to the heuristic mock provider. The OpenAI SDK is
 * imported lazily so the app never requires an API key to boot in
 * development.
 */
export async function getAiAuditProvider(): Promise<AiAuditProvider> {
  if (!hasOpenAiKey) {
    return new MockAiProvider()
  }

  const { OpenAiAuditProvider } =
    await import("@/server/services/audit/ai-provider.openai")
  return new OpenAiAuditProvider()
}
