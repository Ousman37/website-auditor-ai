import "server-only"

import * as cheerio from "cheerio"

import type {
  ExtractedForm,
  ExtractedHeading,
  ExtractedImage,
  ExtractedLink,
  ExtractedSiteData,
} from "@/server/services/audit/types"

const CTA_KEYWORDS = [
  "get started",
  "sign up",
  "start free",
  "try free",
  "book a demo",
  "contact us",
  "learn more",
  "buy now",
  "subscribe",
  "request a quote",
  "download",
]

export function extractSiteData(
  html: string,
  finalUrl: string,
  statusCode: number
): ExtractedSiteData {
  const $ = cheerio.load(html)
  const baseUrl = safeUrl(finalUrl)

  const title = $("head > title").first().text().trim() || null
  const metaDescription =
    $('meta[name="description"]').attr("content")?.trim() || null
  const htmlLang = $("html").attr("lang")?.trim() || null
  const hasViewportMeta = $('meta[name="viewport"]').length > 0
  const hasStructuredData =
    $('script[type="application/ld+json"]').length > 0 ||
    $("[itemscope]").length > 0

  const headings: ExtractedHeading[] = []
  $("h1, h2, h3").each((_, el) => {
    const level = Number(el.tagName.slice(1)) as 1 | 2 | 3
    const text = $(el).text().trim().replace(/\s+/g, " ")
    if (text) headings.push({ level, text })
  })

  const images: ExtractedImage[] = []
  $("img").each((_, el) => {
    const src = $(el).attr("src")
    if (!src) return
    images.push({ src, alt: $(el).attr("alt")?.trim() || null })
  })

  const links: ExtractedLink[] = []
  $("a[href]").each((_, el) => {
    const href = $(el).attr("href")
    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:")
    ) {
      return
    }
    const text = $(el).text().trim().replace(/\s+/g, " ")
    const isExternal = baseUrl ? isExternalLink(href, baseUrl) : false
    links.push({ href, text, isExternal })
  })

  const forms: ExtractedForm[] = []
  $("form").each((_, el) => {
    const fieldCount = $(el).find("input, select, textarea").length
    const hasSubmitButton =
      $(el).find(
        'button[type="submit"], input[type="submit"], button:not([type])'
      ).length > 0
    forms.push({
      action: $(el).attr("action") ?? null,
      method: $(el).attr("method")?.toLowerCase() ?? null,
      fieldCount,
      hasSubmitButton,
    })
  })

  const ctas = new Set<string>()
  $("a, button").each((_, el) => {
    const text = $(el).text().trim().replace(/\s+/g, " ")
    if (!text || text.length > 40) return
    const lower = text.toLowerCase()
    if (CTA_KEYWORDS.some((keyword) => lower.includes(keyword))) {
      ctas.add(text)
    }
  })

  const bodyText = $("body").text().trim().replace(/\s+/g, " ")
  const wordCount = bodyText ? bodyText.split(" ").length : 0

  return {
    finalUrl,
    statusCode,
    title,
    metaDescription,
    htmlLang,
    hasViewportMeta,
    headings,
    images,
    links,
    forms,
    ctas: Array.from(ctas),
    wordCount,
    hasStructuredData,
  }
}

function safeUrl(value: string): URL | null {
  try {
    return new URL(value)
  } catch {
    return null
  }
}

function isExternalLink(href: string, base: URL): boolean {
  try {
    const resolved = new URL(href, base)
    return resolved.hostname !== base.hostname
  } catch {
    return false
  }
}
