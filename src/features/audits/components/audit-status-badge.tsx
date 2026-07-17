import { Badge } from "@/components/ui/badge"
import type { AuditStatus } from "@/generated/prisma/enums"

const STATUS_CONFIG: Record<
  AuditStatus,
  {
    label: string
    variant: "default" | "secondary" | "destructive" | "outline"
  }
> = {
  PENDING: { label: "Pending", variant: "outline" },
  CRAWLING: { label: "Crawling", variant: "secondary" },
  ANALYZING: { label: "Analyzing", variant: "secondary" },
  COMPLETED: { label: "Completed", variant: "default" },
  FAILED: { label: "Failed", variant: "destructive" },
}

export function AuditStatusBadge({ status }: { status: AuditStatus }) {
  const config = STATUS_CONFIG[status]
  return <Badge variant={config.variant}>{config.label}</Badge>
}
