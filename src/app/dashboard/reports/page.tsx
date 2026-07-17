import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"

import { Button } from "@/components/ui/button"
import { AuditEmptyState } from "@/features/audits/components/audit-empty-state"
import { ReportsTable } from "@/features/reports/components/reports-table"
import { getSession } from "@/server/auth/get-session"
import { prisma } from "@/server/db/prisma"

export const metadata: Metadata = { title: "Reports" }

export default async function ReportsPage() {
  const session = await getSession()
  if (!session) redirect("/sign-in")

  const audits = await prisma.audit.findMany({
    where: { requestedById: session.user.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      submittedUrl: true,
      normalizedUrl: true,
      status: true,
      errorMessage: true,
      createdAt: true,
      report: { select: { overallScore: true } },
    },
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Reports</h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Every audit you&apos;ve run, in one place.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/audits/new">New audit</Link>
        </Button>
      </div>

      {audits.length === 0 ? (
        <div className="flex flex-col items-center gap-4">
          <AuditEmptyState />
          <Link
            href="/dashboard/reports/sample"
            className="text-muted-foreground text-sm underline underline-offset-4"
          >
            See a sample report first
          </Link>
        </div>
      ) : (
        <ReportsTable audits={audits} />
      )}
    </div>
  )
}
