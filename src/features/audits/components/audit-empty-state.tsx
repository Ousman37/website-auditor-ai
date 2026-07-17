import Link from "next/link"
import { FileSearch } from "lucide-react"

import { Button } from "@/components/ui/button"

export function AuditEmptyState() {
  return (
    <div className="border-border flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-16 text-center">
      <div className="bg-muted flex size-12 items-center justify-center rounded-full">
        <FileSearch className="text-muted-foreground size-6" />
      </div>
      <h3 className="mt-4 text-sm font-semibold">No audits yet</h3>
      <p className="text-muted-foreground mt-1 max-w-sm text-sm text-balance">
        Run your first audit to see your website&apos;s score, strengths, and
        prioritized fixes.
      </p>
      <Button asChild className="mt-6">
        <Link href="/dashboard/audits/new">Start your first audit</Link>
      </Button>
    </div>
  )
}
