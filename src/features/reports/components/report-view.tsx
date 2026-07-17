import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CategoryScoresGrid } from "@/features/reports/components/category-scores-grid"
import { FindingsByCategory } from "@/features/reports/components/findings-by-category"
import { PriorityFixesList } from "@/features/reports/components/priority-fixes-list"
import { ReportHeader } from "@/features/reports/components/report-header"
import { ScoreGauge } from "@/features/reports/components/score-gauge"
import type { ReportData } from "@/types/report"

export function ReportView({
  report,
  url,
  generatedAt,
  isMock = false,
}: {
  report: ReportData
  url: string
  generatedAt: Date
  isMock?: boolean
}) {
  return (
    <div className="flex flex-col gap-8">
      <ReportHeader url={url} generatedAt={generatedAt} isMock={isMock} />

      <Card>
        <CardContent className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <ScoreGauge
            score={report.overallScore}
            label="Overall score"
            size={140}
          />
          <div className="flex-1">
            <h3 className="text-sm font-semibold">Executive summary</h3>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {report.executiveSummary}
            </p>
          </div>
        </CardContent>
      </Card>

      <div>
        <h3 className="mb-3 text-sm font-semibold">Category scores</h3>
        <CategoryScoresGrid scores={report.categoryScores} />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="order-2 lg:order-1">
          <h3 className="mb-3 text-sm font-semibold">Findings by category</h3>
          <FindingsByCategory findings={report.findings} />
        </div>

        <div className="order-1 lg:order-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Prioritized fixes</CardTitle>
            </CardHeader>
            <CardContent>
              <PriorityFixesList
                fixes={report.priorityFixes}
                findings={report.findings}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
