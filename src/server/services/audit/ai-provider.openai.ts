import "server-only"

import OpenAI from "openai"
import { zodTextFormat } from "openai/helpers/zod"

import { env } from "@/lib/env"
import {
  reportDataSchema,
  reportDataShape,
} from "@/server/services/audit/report-schema"
import type {
  AiAuditInput,
  AiAuditProvider,
} from "@/server/services/audit/types"
import { AuditPipelineError } from "@/server/services/audit/types"
import { AUDIT_CATEGORIES, type ReportData } from "@/types/report"

const MODEL = "gpt-4.1"

const SYSTEM_PROMPT = `You are a senior website consultant producing an audit for a US-based business owner.
Be specific and reference details from the extracted page data. Avoid generic advice.
Every finding must explain what the problem is, why it matters to the business, and a concrete recommended fix.
Score each category from 0-100. The overall score should reflect a realistic, weighted impression of the page — do not default to round numbers like 50 or 80.
Categories: ${AUDIT_CATEGORIES.join(", ")}.`

export class OpenAiAuditProvider implements AiAuditProvider {
  readonly id = MODEL

  private client: OpenAI

  constructor() {
    this.client = new OpenAI({ apiKey: env.OPENAI_API_KEY })
  }

  async generateAudit({ url, extraction }: AiAuditInput): Promise<ReportData> {
    let response
    try {
      response = await this.client.responses.parse({
        model: MODEL,
        input: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `Audit this page and return a full report.\n\nURL: ${url}\n\nExtracted page data (JSON):\n${JSON.stringify(extraction, null, 2)}`,
          },
        ],
        text: {
          format: zodTextFormat(reportDataShape, "website_audit_report"),
        },
      })
    } catch {
      throw new AuditPipelineError(
        "AI_PROVIDER_ERROR",
        "The AI provider failed to generate a report. Please try again."
      )
    }

    const parsed = response.output_parsed
    if (!parsed) {
      throw new AuditPipelineError(
        "AI_PROVIDER_ERROR",
        "The AI provider returned an empty response."
      )
    }

    const validated = reportDataSchema.safeParse(parsed)
    if (!validated.success) {
      throw new AuditPipelineError(
        "AI_PROVIDER_ERROR",
        "The AI provider returned a response that failed validation."
      )
    }

    return validated.data
  }
}
