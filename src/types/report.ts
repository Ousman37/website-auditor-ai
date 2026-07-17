export const AUDIT_CATEGORIES = [
  "ux",
  "copywriting",
  "seo",
  "accessibility",
  "mobile",
  "conversion",
  "performance",
] as const

export type AuditCategory = (typeof AUDIT_CATEGORIES)[number]

export const CATEGORY_LABELS: Record<AuditCategory, string> = {
  ux: "UX",
  copywriting: "Copywriting",
  seo: "SEO",
  accessibility: "Accessibility",
  mobile: "Mobile",
  conversion: "Conversion",
  performance: "Performance",
}

export type FindingPriority = "high" | "medium" | "low"
export type FindingImpact = "high" | "medium" | "low"
export type FindingDifficulty = "easy" | "medium" | "hard"

export interface Finding {
  id: string
  category: AuditCategory
  title: string
  explanation: string
  whyItMatters: string
  recommendation: string
  priority: FindingPriority
  impact: FindingImpact
  difficulty: FindingDifficulty
}

export interface PriorityFix {
  findingId: string
  rank: number
}

export interface ReportData {
  overallScore: number
  executiveSummary: string
  categoryScores: Record<AuditCategory, number>
  findings: Finding[]
  priorityFixes: PriorityFix[]
}
