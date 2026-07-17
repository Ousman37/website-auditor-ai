import type { ReportData } from "@/types/report"

export interface ExtractedHeading {
  level: 1 | 2 | 3
  text: string
}

export interface ExtractedImage {
  src: string
  alt: string | null
}

export interface ExtractedLink {
  href: string
  text: string
  isExternal: boolean
}

export interface ExtractedForm {
  action: string | null
  method: string | null
  fieldCount: number
  hasSubmitButton: boolean
}

/** Structured content pulled from a single fetched HTML page. */
export interface ExtractedSiteData {
  finalUrl: string
  statusCode: number
  title: string | null
  metaDescription: string | null
  htmlLang: string | null
  hasViewportMeta: boolean
  headings: ExtractedHeading[]
  images: ExtractedImage[]
  links: ExtractedLink[]
  forms: ExtractedForm[]
  ctas: string[]
  wordCount: number
  hasStructuredData: boolean
}

export interface AiAuditInput {
  url: string
  extraction: ExtractedSiteData
}

/**
 * Implemented by both the mock provider (default in development) and the
 * real OpenAI-backed provider. The pipeline depends only on this interface,
 * so swapping providers never touches calling code.
 */
export interface AiAuditProvider {
  readonly id: string
  generateAudit(input: AiAuditInput): Promise<ReportData>
}

export type AuditPipelineErrorCode =
  | "INVALID_URL"
  | "BLOCKED_HOST"
  | "FETCH_FAILED"
  | "FETCH_TIMEOUT"
  | "RESPONSE_TOO_LARGE"
  | "UNSUPPORTED_CONTENT_TYPE"
  | "AI_PROVIDER_ERROR"

export class AuditPipelineError extends Error {
  readonly code: AuditPipelineErrorCode

  constructor(code: AuditPipelineErrorCode, message: string) {
    super(message)
    this.name = "AuditPipelineError"
    this.code = code
  }
}
