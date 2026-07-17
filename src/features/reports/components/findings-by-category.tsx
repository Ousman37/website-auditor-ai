import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FindingCard } from "@/features/reports/components/finding-card"
import { AUDIT_CATEGORIES, CATEGORY_LABELS, type Finding } from "@/types/report"

export function FindingsByCategory({ findings }: { findings: Finding[] }) {
  const categoriesWithFindings = AUDIT_CATEGORIES.filter((category) =>
    findings.some((finding) => finding.category === category)
  )

  if (categoriesWithFindings.length === 0) {
    return (
      <p className="text-muted-foreground text-sm">
        No issues were found in this audit.
      </p>
    )
  }

  return (
    <Tabs defaultValue={categoriesWithFindings[0]}>
      <TabsList className="flex-wrap">
        {categoriesWithFindings.map((category) => (
          <TabsTrigger key={category} value={category}>
            {CATEGORY_LABELS[category]}
            <span className="text-muted-foreground ml-1.5 tabular-nums">
              {findings.filter((f) => f.category === category).length}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      {categoriesWithFindings.map((category) => (
        <TabsContent
          key={category}
          value={category}
          className="mt-4 flex flex-col gap-3"
        >
          {findings
            .filter((finding) => finding.category === category)
            .map((finding) => (
              <FindingCard key={finding.id} finding={finding} />
            ))}
        </TabsContent>
      ))}
    </Tabs>
  )
}
