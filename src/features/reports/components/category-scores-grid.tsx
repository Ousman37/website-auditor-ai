import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  AUDIT_CATEGORIES,
  CATEGORY_LABELS,
  type AuditCategory,
} from "@/types/report"

function scoreTextColor(score: number): string {
  if (score >= 80) return "text-emerald-600 dark:text-emerald-400"
  if (score >= 60) return "text-amber-600 dark:text-amber-400"
  return "text-red-600 dark:text-red-400"
}

export function CategoryScoresGrid({
  scores,
}: {
  scores: Record<AuditCategory, number>
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {AUDIT_CATEGORIES.map((category) => (
        <div
          key={category}
          className="border-border bg-card rounded-lg border p-4"
        >
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium">
              {CATEGORY_LABELS[category]}
            </span>
            <span
              className={cn(
                "text-sm font-semibold tabular-nums",
                scoreTextColor(scores[category])
              )}
            >
              {scores[category]}
            </span>
          </div>
          <Progress value={scores[category]} className="mt-2 h-1.5" />
        </div>
      ))}
    </div>
  )
}
