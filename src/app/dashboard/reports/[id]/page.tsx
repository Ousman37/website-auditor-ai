import type { Metadata } from "next"
import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { AlertTriangle, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ReportView } from "@/features/reports/components/report-view"
import { getSession } from "@/server/auth/get-session"
import { prisma } from "@/server/db/prisma"
import type { AuditCategory, Finding, PriorityFix } from "@/types/report"

export const metadata: Metadata = { title: "Report" }

interface ReportPageProps {
  params: Promise<{ id: string }>
}

export default async function ReportPage({ params }: ReportPageProps) {
  const session = await getSession()
  if (!session) redirect("/sign-in")

  const { id } = await params

  const audit = await prisma.audit.findFirst({
    where: { id, requestedById: session.user.id },
    include: { report: true },
  })

  if (!audit) notFound()

  if (
    audit.status === "PENDING" ||
    audit.status === "CRAWLING" ||
    audit.status === "ANALYZING"
  ) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed px-6 py-20 text-center">
        <Loader2 className="text-muted-foreground size-6 animate-spin" />
        <h2 className="text-sm font-semibold">Your audit is still running</h2>
        <p className="text-muted-foreground max-w-sm text-sm">
          This usually takes under a minute. Refresh this page in a moment.
        </p>
      </div>
    )
  }

  if (audit.status === "FAILED" || !audit.report) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed px-6 py-20 text-center">
        <AlertTriangle className="text-destructive size-6" />
        <h2 className="text-sm font-semibold">
          This audit couldn&apos;t be completed
        </h2>
        <p className="text-muted-foreground max-w-sm text-sm">
          {audit.errorMessage ??
            "Something went wrong while auditing this site."}
        </p>
        <Button asChild size="sm" className="mt-2">
          <Link href="/dashboard/audits/new">Try another audit</Link>
        </Button>
      </div>
    )
  }

  const { report } = audit

  return (
    <ReportView
      url={audit.normalizedUrl}
      generatedAt={report.createdAt}
      report={{
        overallScore: report.overallScore,
        executiveSummary: report.executiveSummary,
        // Validated against reportDataSchema before it was ever written to
        // the database (see createAudit), so this cast is safe.
        categoryScores: report.categoryScores as unknown as Record<
          AuditCategory,
          number
        >,
        findings: report.findings as unknown as Finding[],
        priorityFixes: report.priorityFixes as unknown as PriorityFix[],
      }}
    />
  )
}
