import "server-only"

import { AuditPipelineError } from "@/server/services/audit/types"
import { assertSafeToFetch } from "@/server/services/audit/ssrf-guard"

const FETCH_TIMEOUT_MS = 10_000
const MAX_RESPONSE_BYTES = 5 * 1024 * 1024 // 5 MB
const MAX_REDIRECTS = 5
const USER_AGENT = "WebsiteAuditorAI/1.0 (+https://websiteauditor.ai/bot)"

export interface FetchedPage {
  finalUrl: string
  statusCode: number
  html: string
}

/**
 * Fetches a single public HTML page while defending against SSRF: every
 * hop (including redirects) is re-validated against the SSRF guard, the
 * response is capped in size, given a hard timeout, and rejected unless it
 * declares an HTML content type.
 */
export async function fetchPublicHtml(startUrl: URL): Promise<FetchedPage> {
  let currentUrl = startUrl

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const safety = await assertSafeToFetch(currentUrl)
    if (!safety.allowed) {
      throw new AuditPipelineError(
        "BLOCKED_HOST",
        safety.reason ?? "This URL cannot be audited"
      )
    }

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)

    let response: Response
    try {
      response = await fetch(currentUrl, {
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "text/html,application/xhtml+xml",
        },
      })
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        throw new AuditPipelineError(
          "FETCH_TIMEOUT",
          "The website took too long to respond"
        )
      }
      throw new AuditPipelineError(
        "FETCH_FAILED",
        "Could not reach this website"
      )
    } finally {
      clearTimeout(timeout)
    }

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location")
      if (!location) {
        throw new AuditPipelineError(
          "FETCH_FAILED",
          "The website sent a redirect with no destination"
        )
      }
      currentUrl = new URL(location, currentUrl)
      continue
    }

    if (!response.ok) {
      throw new AuditPipelineError(
        "FETCH_FAILED",
        `The website responded with status ${response.status}`
      )
    }

    const contentType = response.headers.get("content-type") ?? ""
    if (
      !contentType.includes("text/html") &&
      !contentType.includes("application/xhtml+xml")
    ) {
      throw new AuditPipelineError(
        "UNSUPPORTED_CONTENT_TYPE",
        "This URL did not return an HTML page"
      )
    }

    const html = await readBodyWithLimit(response)

    return {
      finalUrl: currentUrl.toString(),
      statusCode: response.status,
      html,
    }
  }

  throw new AuditPipelineError("FETCH_FAILED", "Too many redirects")
}

async function readBodyWithLimit(response: Response): Promise<string> {
  const reader = response.body?.getReader()
  if (!reader) {
    return response.text()
  }

  const decoder = new TextDecoder()
  let received = 0
  let result = ""

  for (;;) {
    const { done, value } = await reader.read()
    if (done) break

    received += value.byteLength
    if (received > MAX_RESPONSE_BYTES) {
      await reader.cancel()
      throw new AuditPipelineError(
        "RESPONSE_TOO_LARGE",
        "This page is too large to audit"
      )
    }

    result += decoder.decode(value, { stream: true })
  }

  result += decoder.decode()
  return result
}
