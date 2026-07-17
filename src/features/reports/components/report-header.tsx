import { Badge } from "@/components/ui/badge"
import { formatDate, hostnameFromUrl } from "@/lib/format"

export function ReportHeader({
  url,
  generatedAt,
  isMock,
}: {
  url: string
  generatedAt: Date
  isMock: boolean
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            {hostnameFromUrl(url)}
          </h1>
          {isMock && (
            <Badge variant="outline" className="text-muted-foreground">
              Sample report
            </Badge>
          )}
        </div>
        <p className="text-muted-foreground mt-1 text-sm">
          Audited {formatDate(generatedAt)} · {url}
        </p>
      </div>
    </div>
  )
}
