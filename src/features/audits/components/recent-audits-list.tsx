import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { AuditStatusBadge } from "@/features/audits/components/audit-status-badge"
import { formatRelativeDate, hostnameFromUrl } from "@/lib/format"
import type { AuditListItem } from "@/types/audit"

export function RecentAuditsList({ audits }: { audits: AuditListItem[] }) {
  return (
    <ul className="divide-border border-border divide-y rounded-xl border">
      {audits.map((audit) => (
        <li key={audit.id}>
          <Link
            href={
              audit.status === "COMPLETED"
                ? `/dashboard/reports/${audit.id}`
                : "/dashboard/reports"
            }
            className="hover:bg-muted/50 flex items-center justify-between gap-4 px-4 py-3.5 transition-colors"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {hostnameFromUrl(audit.normalizedUrl)}
              </p>
              <p className="text-muted-foreground mt-0.5 text-xs">
                {formatRelativeDate(audit.createdAt)}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              {audit.report && (
                <span className="text-sm font-semibold">
                  {audit.report.overallScore}
                  <span className="text-muted-foreground font-normal">
                    /100
                  </span>
                </span>
              )}
              <AuditStatusBadge status={audit.status} />
              <ArrowRight className="text-muted-foreground size-4" />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
