import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Finding, PriorityFix } from "@/types/report"
import { CATEGORY_LABELS } from "@/types/report"

export function PriorityFixesList({
  fixes,
  findings,
}: {
  fixes: PriorityFix[]
  findings: Finding[]
}) {
  const findingById = new Map(findings.map((f) => [f.id, f]))
  const sorted = [...fixes].sort((a, b) => a.rank - b.rank).slice(0, 10)

  return (
    <ol className="flex flex-col gap-2">
      {sorted.map((fix) => {
        const finding = findingById.get(fix.findingId)
        if (!finding) return null

        return (
          <li key={fix.findingId}>
            <a
              href={`#${finding.id}`}
              className="border-border bg-card hover:bg-muted/50 flex items-start gap-3 rounded-lg border p-3.5 transition-colors"
            >
              <span
                className={cn(
                  "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                  fix.rank <= 3
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {fix.rank}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{finding.title}</p>
                <div className="text-muted-foreground mt-1 flex flex-wrap items-center gap-2 text-xs">
                  <Badge variant="outline" className="text-xs">
                    {CATEGORY_LABELS[finding.category]}
                  </Badge>
                  <span className="capitalize">
                    {finding.priority} priority
                  </span>
                </div>
              </div>
            </a>
          </li>
        )
      })}
    </ol>
  )
}
