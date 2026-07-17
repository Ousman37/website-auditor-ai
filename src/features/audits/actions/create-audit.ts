"use server"

import { revalidatePath } from "next/cache"

import { newAuditSchema } from "@/features/audits/schemas/audit-schema"
import type { Prisma } from "@/generated/prisma/client"
import { prisma } from "@/server/db/prisma"
import { getSession } from "@/server/auth/get-session"
import { runAuditPipeline } from "@/server/services/audit/pipeline"
import { reportDataSchema } from "@/server/services/audit/report-schema"
import { AuditPipelineError } from "@/server/services/audit/types"

export interface CreateAuditResult {
  success: boolean
  auditId?: string
  error?: string
}

export async function createAudit(input: {
  url: string
}): Promise<CreateAuditResult> {
  const session = await getSession()
  if (!session) {
    return { success: false, error: "You must be signed in to run an audit." }
  }

  const parsed = newAuditSchema.safeParse(input)
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Enter a valid website URL",
    }
  }

  const audit = await prisma.audit.create({
    data: {
      submittedUrl: input.url,
      normalizedUrl: parsed.data.url,
      status: "CRAWLING",
      requestedById: session.user.id,
    },
  })

  try {
    const {
      extraction,
      report: rawReport,
      providerId,
    } = await runAuditPipeline(parsed.data.url)

    // Defense in depth: re-validate the report shape here regardless of
    // which provider produced it, so a malformed report can never reach
    // the database even if a future provider skips its own validation.
    const validation = reportDataSchema.safeParse(rawReport)
    if (!validation.success) {
      throw new AuditPipelineError(
        "AI_PROVIDER_ERROR",
        "The generated report did not match the expected format."
      )
    }
    const report = validation.data

    await prisma.$transaction([
      prisma.report.create({
        data: {
          auditId: audit.id,
          overallScore: report.overallScore,
          executiveSummary: report.executiveSummary,
          categoryScores:
            report.categoryScores as unknown as Prisma.InputJsonValue,
          findings: report.findings as unknown as Prisma.InputJsonValue,
          priorityFixes:
            report.priorityFixes as unknown as Prisma.InputJsonValue,
          extraction: extraction as unknown as Prisma.InputJsonValue,
          generatedBy: providerId,
        },
      }),
      prisma.audit.update({
        where: { id: audit.id },
        data: { status: "COMPLETED" },
      }),
    ])
  } catch (error) {
    const message =
      error instanceof AuditPipelineError
        ? error.message
        : "Something went wrong while auditing this site. Please try again."

    await prisma.audit.update({
      where: { id: audit.id },
      data: { status: "FAILED", errorMessage: message },
    })

    return { success: false, error: message }
  }

  revalidatePath("/dashboard/reports")
  revalidatePath("/dashboard")

  return { success: true, auditId: audit.id }
}
