import type { Metadata } from "next"

import { ReportView } from "@/features/reports/components/report-view"
import {
  MOCK_REPORT,
  MOCK_REPORT_GENERATED_AT,
  MOCK_REPORT_URL,
} from "@/features/reports/data/mock-report"

export const metadata: Metadata = { title: "Sample report" }

export default function SampleReportPage() {
  return (
    <ReportView
      report={MOCK_REPORT}
      url={MOCK_REPORT_URL}
      generatedAt={MOCK_REPORT_GENERATED_AT}
      isMock
    />
  )
}
