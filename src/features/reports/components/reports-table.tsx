import Link from "next/link"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { AuditStatusBadge } from "@/features/audits/components/audit-status-badge"
import { formatDate, hostnameFromUrl } from "@/lib/format"
import type { AuditListItem } from "@/types/audit"

export function ReportsTable({ audits }: { audits: AuditListItem[] }) {
  return (
    <div className="border-border overflow-hidden rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Website</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Score</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Report</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {audits.map((audit) => (
            <TableRow key={audit.id}>
              <TableCell className="font-medium">
                {hostnameFromUrl(audit.normalizedUrl)}
              </TableCell>
              <TableCell>
                <AuditStatusBadge status={audit.status} />
              </TableCell>
              <TableCell className="tabular-nums">
                {audit.report ? `${audit.report.overallScore}/100` : "—"}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {formatDate(audit.createdAt)}
              </TableCell>
              <TableCell className="text-right">
                {audit.status === "COMPLETED" ? (
                  <Link
                    href={`/dashboard/reports/${audit.id}`}
                    className="text-sm font-medium underline underline-offset-4"
                  >
                    View
                  </Link>
                ) : audit.status === "FAILED" ? (
                  <span className="text-muted-foreground text-sm">
                    {audit.errorMessage ?? "Failed"}
                  </span>
                ) : (
                  <span className="text-muted-foreground text-sm">
                    In progress…
                  </span>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
