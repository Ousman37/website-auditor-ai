import "server-only"

import { z } from "zod"

import { AUDIT_CATEGORIES } from "@/types/report"

/**
 * Validates the JSON an AI provider returns before we ever store or render
 * it. AI output is untrusted input — this is the boundary that guarantees
 * a malformed or hallucinated response can never reach the database or UI.
 */

const categoryEnum = z.enum(AUDIT_CATEGORIES)
const priorityEnum = z.enum(["high", "medium", "low"])
const difficultyEnum = z.enum(["easy", "medium", "hard"])

const findingSchema = z.object({
  id: z.string().min(1),
  category: categoryEnum,
  title: z.string().min(1).max(120),
  explanation: z.string().min(1).max(1000),
  whyItMatters: z.string().min(1).max(1000),
  recommendation: z.string().min(1).max(1000),
  priority: priorityEnum,
  impact: priorityEnum,
  difficulty: difficultyEnum,
})

const priorityFixSchema = z.object({
  findingId: z.string().min(1),
  rank: z.number().int().min(1),
})

// Plain object shape (no cross-field refinement) so it can be handed to
// OpenAI's structured-output helpers, which require a representable JSON
// schema. Full validation happens via `reportDataSchema` below.
export const reportDataShape = z.object({
  overallScore: z.number().int().min(0).max(100),
  executiveSummary: z.string().min(1).max(2000),
  categoryScores: z.object(
    Object.fromEntries(
      AUDIT_CATEGORIES.map((category) => [
        category,
        z.number().int().min(0).max(100),
      ])
    ) as Record<(typeof AUDIT_CATEGORIES)[number], z.ZodNumber>
  ),
  findings: z.array(findingSchema).min(1).max(40),
  priorityFixes: z.array(priorityFixSchema).max(40),
})

export const reportDataSchema = reportDataShape.refine(
  (report) => {
    const findingIds = new Set(report.findings.map((f) => f.id))
    return report.priorityFixes.every((fix) => findingIds.has(fix.findingId))
  },
  { message: "priorityFixes must reference an existing finding id" }
)
