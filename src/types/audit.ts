import type { AuditStatus } from "@/generated/prisma/enums"

export interface AuditListItem {
  id: string
  submittedUrl: string
  normalizedUrl: string
  status: AuditStatus
  errorMessage: string | null
  createdAt: Date
  report: { overallScore: number } | null
}
