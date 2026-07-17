import "server-only"

import { getAiAuditProvider } from "@/server/services/audit/ai-provider"
import { extractSiteData } from "@/server/services/audit/extractor"
import { fetchPublicHtml } from "@/server/services/audit/fetcher"
import { AuditPipelineError } from "@/server/services/audit/types"
import type { ExtractedSiteData } from "@/server/services/audit/types"
import type { ReportData } from "@/types/report"

export interface AuditPipelineResult {
  extraction: ExtractedSiteData
  report: ReportData
  providerId: string
}

/**
 * End-to-end pipeline for a single audit: validate → fetch → extract → analyze.
 * `normalizedUrl` must already be validated (see `newAuditSchema`) — this
 * function re-validates the host at fetch time regardless, since DNS can
 * change between form submission and execution.
 */
export async function runAuditPipeline(
  normalizedUrl: string
): Promise<AuditPipelineResult> {
  let target: URL
  try {
    target = new URL(normalizedUrl)
  } catch {
    throw new AuditPipelineError("INVALID_URL", "Enter a valid website URL")
  }

  const page = await fetchPublicHtml(target)
  const extraction = extractSiteData(page.html, page.finalUrl, page.statusCode)

  const provider = await getAiAuditProvider()
  const report = await provider.generateAudit({
    url: page.finalUrl,
    extraction,
  })

  return { extraction, report, providerId: provider.id }
}
