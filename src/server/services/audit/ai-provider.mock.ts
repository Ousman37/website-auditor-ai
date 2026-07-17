import "server-only"

import type {
  AiAuditInput,
  AiAuditProvider,
  ExtractedSiteData,
} from "@/server/services/audit/types"
import type {
  AuditCategory,
  Finding,
  PriorityFix,
  ReportData,
} from "@/types/report"

/**
 * Development fallback used whenever OPENAI_API_KEY is not configured.
 * Unlike a static placeholder, this runs real heuristics against the
 * crawled page so the report reacts to the actual site — but it is not an
 * AI model and must never be presented to users as one. `generatedBy` is
 * always set to "mock" so this is traceable end-to-end.
 */
export class MockAiProvider implements AiAuditProvider {
  readonly id = "mock"

  async generateAudit({ url, extraction }: AiAuditInput): Promise<ReportData> {
    const findings = buildFindings(extraction)
    const categoryScores = scoreCategories(extraction, findings)
    const overallScore = weightedOverallScore(categoryScores)
    const priorityFixes = rankFindings(findings)

    return {
      overallScore,
      executiveSummary: buildExecutiveSummary(url, overallScore, findings),
      categoryScores,
      findings,
      priorityFixes,
    }
  }
}

function buildFindings(data: ExtractedSiteData): Finding[] {
  const findings: Finding[] = []
  const push = (finding: Omit<Finding, "id">) =>
    findings.push({ ...finding, id: crypto.randomUUID() })

  const h1Count = data.headings.filter((h) => h.level === 1).length

  if (!data.title) {
    push({
      category: "seo",
      title: "Missing page title",
      explanation: "This page has no <title> tag, or it is empty.",
      whyItMatters:
        "The title tag is the single most important on-page SEO signal and is what shows up as your search result headline and browser tab label.",
      recommendation:
        "Add a unique, descriptive title between 30 and 60 characters that includes your primary keyword and brand name.",
      priority: "high",
      impact: "high",
      difficulty: "easy",
    })
  } else if (data.title.length > 60 || data.title.length < 15) {
    push({
      category: "seo",
      title: "Title tag length is not optimized",
      explanation: `The current title is ${data.title.length} characters ("${truncate(data.title, 60)}").`,
      whyItMatters:
        "Titles outside the 30-60 character range often get truncated in search results or fail to communicate enough context to earn a click.",
      recommendation:
        "Rewrite the title to fall between 30 and 60 characters while keeping it specific and benefit-led.",
      priority: "medium",
      impact: "medium",
      difficulty: "easy",
    })
  }

  if (!data.metaDescription) {
    push({
      category: "seo",
      title: "Missing meta description",
      explanation: "No meta description was found on this page.",
      whyItMatters:
        "Search engines often use the meta description as the snippet shown under your title in results — without one, Google writes it for you, and it usually undersells the page.",
      recommendation:
        "Write a 120-155 character meta description that summarizes the page and includes a reason to click through.",
      priority: "medium",
      impact: "medium",
      difficulty: "easy",
    })
  }

  if (h1Count === 0) {
    push({
      category: "seo",
      title: "No H1 heading found",
      explanation: "The page does not contain a top-level <h1> heading.",
      whyItMatters:
        "The H1 tells both users and search engines what the page is about at a glance. Pages without one tend to feel unclear and rank worse for their target topic.",
      recommendation:
        "Add a single, clear H1 near the top of the page that states the core value proposition.",
      priority: "high",
      impact: "medium",
      difficulty: "easy",
    })
  } else if (h1Count > 1) {
    push({
      category: "seo",
      title: `Multiple H1 headings found (${h1Count})`,
      explanation:
        "More than one <h1> was found on the page, which dilutes the page's topical focus.",
      whyItMatters:
        "Multiple H1s make it harder for search engines to understand the primary topic of the page and can confuse the visual hierarchy for screen reader users.",
      recommendation:
        "Keep a single H1 for the main headline and demote the others to H2 or H3.",
      priority: "low",
      impact: "low",
      difficulty: "easy",
    })
  }

  const imagesMissingAlt = data.images.filter((img) => !img.alt).length
  if (data.images.length > 0 && imagesMissingAlt > 0) {
    push({
      category: "accessibility",
      title: `${imagesMissingAlt} of ${data.images.length} images are missing alt text`,
      explanation: "These images have no alt attribute, or it is empty.",
      whyItMatters:
        "Alt text is how screen reader users understand what an image shows, and it's also a WCAG 2.1 Level A requirement (1.1.1 Non-text Content).",
      recommendation:
        'Add descriptive alt text to every meaningful image. Purely decorative images should use alt="" so screen readers skip them.',
      priority:
        imagesMissingAlt / Math.max(data.images.length, 1) > 0.5
          ? "high"
          : "medium",
      impact: "medium",
      difficulty: "medium",
    })
  }

  if (!data.htmlLang) {
    push({
      category: "accessibility",
      title: "Missing lang attribute on <html>",
      explanation: "The <html> element does not declare a lang attribute.",
      whyItMatters:
        "Without a declared language, screen readers may mispronounce content and translation tools can't reliably detect the page's language.",
      recommendation:
        'Add lang="en" (or the appropriate language code) to the <html> tag.',
      priority: "low",
      impact: "low",
      difficulty: "easy",
    })
  }

  if (!data.hasViewportMeta) {
    push({
      category: "mobile",
      title: "Missing responsive viewport meta tag",
      explanation: 'No <meta name="viewport"> tag was found.',
      whyItMatters:
        "Without a viewport meta tag, mobile browsers render the page at desktop width and zoom out, forcing visitors to pinch-zoom to read anything.",
      recommendation:
        'Add <meta name="viewport" content="width=device-width, initial-scale=1"> to the page head.',
      priority: "high",
      impact: "high",
      difficulty: "easy",
    })
  }

  if (data.ctas.length === 0) {
    push({
      category: "conversion",
      title: "No clear call to action detected",
      explanation:
        'No button or link with common call-to-action language (e.g. "Get started", "Sign up", "Book a demo") was found.',
      whyItMatters:
        "Visitors rarely take the next step on their own — pages without an obvious, repeated CTA convert significantly worse.",
      recommendation:
        "Add a specific, action-oriented CTA above the fold and repeat it after key sections of content.",
      priority: "high",
      impact: "high",
      difficulty: "medium",
    })
  }

  if (data.forms.some((form) => form.fieldCount > 0 && !form.hasSubmitButton)) {
    push({
      category: "conversion",
      title: "A form is missing a visible submit button",
      explanation:
        "At least one form has input fields but no detectable submit button.",
      whyItMatters:
        "Users can't complete a form they can't submit — this directly blocks signups, checkouts, or lead capture.",
      recommendation:
        "Ensure every form includes a clearly labeled submit button, even if submission is also triggered by pressing Enter.",
      priority: "high",
      impact: "high",
      difficulty: "easy",
    })
  }

  if (data.wordCount < 150) {
    push({
      category: "copywriting",
      title: "Page content is very thin",
      explanation: `The page has approximately ${data.wordCount} words of visible text.`,
      whyItMatters:
        "Thin content gives search engines little to rank and gives visitors little reason to trust or understand the offer before leaving.",
      recommendation:
        "Expand the page with real detail about the problem you solve, how it works, and why visitors should trust you — aim for at least 300-500 words for a landing page.",
      priority: "medium",
      impact: "medium",
      difficulty: "medium",
    })
  }

  if (!data.hasStructuredData) {
    push({
      category: "seo",
      title: "No structured data found",
      explanation:
        "No JSON-LD or microdata structured data was detected on the page.",
      whyItMatters:
        "Structured data helps search engines display rich results (ratings, breadcrumbs, pricing) that improve click-through rate.",
      recommendation:
        "Add JSON-LD structured data appropriate to the page type (Organization, Product, or FAQ schema are common starting points).",
      priority: "low",
      impact: "low",
      difficulty: "medium",
    })
  }

  const internalLinks = data.links.filter((link) => !link.isExternal)
  if (internalLinks.length < 3) {
    push({
      category: "ux",
      title: "Very few internal links",
      explanation: `Only ${internalLinks.length} internal link(s) were found on the page.`,
      whyItMatters:
        "Sparse internal linking makes it harder for visitors to explore your site and for search engines to discover other pages.",
      recommendation:
        "Link to related pages, pricing, and key content from the body of the page, not just the navigation.",
      priority: "low",
      impact: "low",
      difficulty: "easy",
    })
  }

  return findings
}

function scoreCategories(
  data: ExtractedSiteData,
  findings: Finding[]
): Record<AuditCategory, number> {
  const penalties = new Map<AuditCategory, number>()

  for (const finding of findings) {
    const weight = { high: 18, medium: 10, low: 5 }[finding.priority]
    penalties.set(
      finding.category,
      (penalties.get(finding.category) ?? 0) + weight
    )
  }

  const categories: AuditCategory[] = [
    "ux",
    "copywriting",
    "seo",
    "accessibility",
    "mobile",
    "conversion",
    "performance",
  ]

  const scores = {} as Record<AuditCategory, number>
  for (const category of categories) {
    const penalty = penalties.get(category) ?? 0
    scores[category] = clampScore(96 - penalty)
  }

  // Performance has no crawler signal yet (no real page-speed data), so we
  // report a conservative, clearly-average score rather than fabricating one.
  scores.performance = 70

  // Reward pages that clearly did the basics right instead of only ever
  // subtracting points.
  if (data.images.length > 0 && data.images.every((img) => img.alt)) {
    scores.accessibility = clampScore(scores.accessibility + 4)
  }

  return scores
}

function weightedOverallScore(scores: Record<AuditCategory, number>): number {
  const weights: Record<AuditCategory, number> = {
    ux: 0.18,
    conversion: 0.18,
    seo: 0.16,
    accessibility: 0.14,
    copywriting: 0.14,
    mobile: 0.12,
    performance: 0.08,
  }

  const weighted = Object.entries(scores).reduce((sum, [category, score]) => {
    return sum + score * weights[category as AuditCategory]
  }, 0)

  return Math.round(weighted)
}

function rankFindings(findings: Finding[]): PriorityFix[] {
  const priorityWeight = { high: 0, medium: 1, low: 2 }
  return [...findings]
    .sort((a, b) => priorityWeight[a.priority] - priorityWeight[b.priority])
    .map((finding, index) => ({ findingId: finding.id, rank: index + 1 }))
}

function buildExecutiveSummary(
  url: string,
  overallScore: number,
  findings: Finding[]
): string {
  const host = safeHostname(url)
  const highPriorityCount = findings.filter((f) => f.priority === "high").length

  if (findings.length === 0) {
    return `${host} scored ${overallScore}/100. This page follows the fundamentals well — no high-priority issues were found in this automated pass. Review the full breakdown below for smaller refinements.`
  }

  const topThree = findings
    .filter((f) => f.priority === "high")
    .slice(0, 3)
    .map((f) => f.title.toLowerCase())

  const highlight =
    topThree.length > 0
      ? ` The most urgent issues are ${listJoin(topThree)}.`
      : ""

  return `${host} scored ${overallScore}/100 across UX, copywriting, SEO, accessibility, mobile, conversion, and performance. We found ${findings.length} issue${findings.length === 1 ? "" : "s"}, ${highPriorityCount} of which ${highPriorityCount === 1 ? "is" : "are"} high priority.${highlight} See the prioritized fix list below for what to tackle first.`
}

function listJoin(items: string[]): string {
  if (items.length === 1) return items[0]
  if (items.length === 2) return `${items[0]} and ${items[1]}`
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`
}

function safeHostname(url: string): string {
  try {
    return new URL(url).hostname
  } catch {
    return url
  }
}

function truncate(value: string, max: number): string {
  return value.length > max ? `${value.slice(0, max)}…` : value
}

function clampScore(score: number): number {
  return Math.max(20, Math.min(99, Math.round(score)))
}
