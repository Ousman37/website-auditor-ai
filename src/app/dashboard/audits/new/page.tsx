import type { Metadata } from "next"

import { NewAuditForm } from "@/features/audits/components/new-audit-form"

export const metadata: Metadata = { title: "New Audit" }

interface NewAuditPageProps {
  searchParams: Promise<{ url?: string }>
}

export default async function NewAuditPage({
  searchParams,
}: NewAuditPageProps) {
  const { url } = await searchParams

  return (
    <div className="flex flex-col gap-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold tracking-tight">New audit</h2>
        <p className="text-muted-foreground mx-auto mt-1 max-w-md text-sm text-balance">
          Paste a website URL below. We&apos;ll crawl the public page and
          generate a full report in about a minute.
        </p>
      </div>

      <NewAuditForm defaultUrl={url} />
    </div>
  )
}
