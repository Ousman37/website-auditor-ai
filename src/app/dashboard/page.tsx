import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { FileText, Gauge, PlusCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AuditEmptyState } from "@/features/audits/components/audit-empty-state"
import { RecentAuditsList } from "@/features/audits/components/recent-audits-list"
import { getSession } from "@/server/auth/get-session"
import { prisma } from "@/server/db/prisma"

export const metadata: Metadata = { title: "Dashboard" }

export default async function DashboardPage() {
  const session = await getSession()
  if (!session) redirect("/sign-in")

  const audits = await prisma.audit.findMany({
    where: { requestedById: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 8,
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

  const completed = audits.filter((a) => a.report)
  const averageScore = completed.length
    ? Math.round(
        completed.reduce((sum, a) => sum + (a.report?.overallScore ?? 0), 0) /
          completed.length
      )
    : null

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Welcome back, {session.user.name.split(" ")[0]}
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Here&apos;s an overview of your website audits.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/audits/new">
            <PlusCircle className="size-4" />
            New audit
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-muted-foreground text-sm font-medium">
              Total audits
            </CardTitle>
            <FileText className="text-muted-foreground size-4" />
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">{audits.length}</span>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-muted-foreground text-sm font-medium">
              Average score
            </CardTitle>
            <Gauge className="text-muted-foreground size-4" />
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold">
              {averageScore !== null ? averageScore : "—"}
            </span>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-muted-foreground text-sm font-medium">
              Current plan
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <span className="text-2xl font-semibold capitalize">
              {session.user.plan ?? "free"}
            </span>
            <Button variant="link" size="sm" asChild className="h-auto p-0">
              <Link href="/dashboard/billing">Upgrade</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold">Recent audits</h3>
        {audits.length === 0 ? (
          <AuditEmptyState />
        ) : (
          <RecentAuditsList audits={audits} />
        )}
      </div>
    </div>
  )
}
