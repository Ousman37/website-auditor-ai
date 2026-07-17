import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type {
  Finding,
  FindingDifficulty,
  FindingImpact,
  FindingPriority,
} from "@/types/report"

const PRIORITY_STYLES: Record<FindingPriority, string> = {
  high: "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-400",
  medium:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-400",
  low: "border-border bg-muted text-muted-foreground",
}

const IMPACT_LABEL: Record<FindingImpact, string> = {
  high: "High impact",
  medium: "Medium impact",
  low: "Low impact",
}

const DIFFICULTY_LABEL: Record<FindingDifficulty, string> = {
  easy: "Easy fix",
  medium: "Moderate effort",
  hard: "Significant effort",
}

export function FindingCard({ finding }: { finding: Finding }) {
  return (
    <div
      id={finding.id}
      className="border-border bg-card scroll-mt-24 rounded-lg border p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h4 className="font-semibold">{finding.title}</h4>
        <Badge
          className={cn(
            "shrink-0 border capitalize",
            PRIORITY_STYLES[finding.priority]
          )}
        >
          {finding.priority} priority
        </Badge>
      </div>

      <p className="text-muted-foreground mt-2 text-sm">
        {finding.explanation}
      </p>

      <div className="mt-4 flex flex-col gap-3 text-sm">
        <div>
          <span className="font-medium">Why it matters — </span>
          <span className="text-muted-foreground">{finding.whyItMatters}</span>
        </div>
        <div>
          <span className="font-medium">Recommended fix — </span>
          <span className="text-muted-foreground">
            {finding.recommendation}
          </span>
        </div>
      </div>

      <div className="text-muted-foreground mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs">
        <span>{IMPACT_LABEL[finding.impact]}</span>
        <span>{DIFFICULTY_LABEL[finding.difficulty]}</span>
      </div>
    </div>
  )
}
