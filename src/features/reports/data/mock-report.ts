import type { Finding, PriorityFix, ReportData } from "@/types/report"

/**
 * Realistic sample report shown on the empty Reports page ("see a sample
 * report") so new users understand the product before running their first
 * audit. Written by hand to match the depth we expect from the real AI
 * provider — not lorem-ipsum placeholder copy.
 */

const findings: Finding[] = [
  {
    id: "f-hero-cta",
    category: "conversion",
    title: "Homepage hero has no primary call to action",
    explanation:
      'The hero section leads with a product photo and tagline, but there is no button — visitors have to scroll to find "Shop Now" further down the page.',
    whyItMatters:
      "The hero is the highest-attention area on the page. Every second a visitor spends looking for what to do next is a chance for them to bounce, especially on mobile where scrolling feels like more effort.",
    recommendation:
      'Add a single, high-contrast CTA button in the hero (e.g. "Shop the Collection") that links directly to your best-selling category.',
    priority: "high",
    impact: "high",
    difficulty: "easy",
  },
  {
    id: "f-checkout-trust",
    category: "conversion",
    title: "No trust signals near the checkout button",
    explanation:
      'The product page\'s "Add to Cart" button has no supporting trust content nearby — no shipping info, return policy, or security badges.',
    whyItMatters:
      "First-time visitors are evaluating risk right before they buy. Missing reassurance at this exact moment is one of the most common causes of cart abandonment.",
    recommendation:
      "Add a short line under the buy button covering free shipping threshold, return window, and a secure-checkout icon.",
    priority: "high",
    impact: "high",
    difficulty: "easy",
  },
  {
    id: "f-pricing-clarity",
    category: "conversion",
    title: "Bundle pricing is confusing",
    explanation:
      "The 3-pack bundle shows a total price but doesn't show the per-unit savings compared to buying individually.",
    whyItMatters:
      "Shoppers comparing options mentally calculate savings — if you don't do the math for them, many will assume the bundle isn't actually cheaper and skip it.",
    recommendation:
      'Show "$12/unit — save 20%" style messaging directly on bundle pricing.',
    priority: "medium",
    impact: "medium",
    difficulty: "easy",
  },
  {
    id: "f-headline-generic",
    category: "copywriting",
    title: "Homepage headline doesn't communicate a specific benefit",
    explanation:
      'The current headline, "Gear built for the outdoors," could describe almost any outdoor brand.',
    whyItMatters:
      "Generic headlines fail to differentiate you from competitors and give visitors no reason to keep reading instead of hitting back.",
    recommendation:
      'Lead with your specific differentiator — e.g. "Lifetime-guaranteed hiking gear, shipped from Colorado in 2 days."',
    priority: "medium",
    impact: "high",
    difficulty: "medium",
  },
  {
    id: "f-product-copy-features",
    category: "copywriting",
    title: "Product descriptions list specs, not benefits",
    explanation:
      'Descriptions read like spec sheets ("600D ripstop polyester, 32L capacity") without explaining what that means for the customer.',
    whyItMatters:
      'Most shoppers don\'t know what "600D ripstop" means. Translating specs into outcomes ("survives years of trail abuse") is what actually persuades.',
    recommendation:
      "Pair each spec with a one-line benefit translation, written for a non-expert buyer.",
    priority: "medium",
    impact: "medium",
    difficulty: "medium",
  },
  {
    id: "f-title-tag",
    category: "seo",
    title: "Homepage title tag is too short to be competitive",
    explanation:
      'The title tag is "North Loop" — 10 characters, with no keywords or category context.',
    whyItMatters:
      "Search engines use the title tag heavily to understand and rank the page. A brand-only title wastes an opportunity to rank for what you actually sell.",
    recommendation:
      'Rewrite to something like "North Loop Outdoor — Hiking & Camping Gear Built to Last" (under 60 characters).',
    priority: "high",
    impact: "high",
    difficulty: "easy",
  },
  {
    id: "f-meta-description",
    category: "seo",
    title: "Meta description is missing on product pages",
    explanation:
      "Category and product pages have no meta description, so Google auto-generates a snippet from body text.",
    whyItMatters:
      "Auto-generated snippets are often awkward mid-sentence fragments, which reduces click-through rate even when you rank well.",
    recommendation:
      "Add unique 120-155 character meta descriptions to your top 20 product pages first, then expand from there.",
    priority: "medium",
    impact: "medium",
    difficulty: "medium",
  },
  {
    id: "f-alt-text",
    category: "accessibility",
    title: "68% of product images are missing alt text",
    explanation:
      "Across the pages we sampled, most product photos have empty or missing alt attributes.",
    whyItMatters:
      "Screen reader users can't tell what a product looks like without alt text, and this is also a WCAG 2.1 Level A failure (1.1.1 Non-text Content).",
    recommendation:
      'Add descriptive alt text for every product image, e.g. "Forest green 32L hiking backpack, front view."',
    priority: "high",
    impact: "medium",
    difficulty: "medium",
  },
  {
    id: "f-contrast",
    category: "accessibility",
    title: "Low contrast on secondary buttons",
    explanation:
      'The light gray "Add to Wishlist" button on a white background measures roughly 2.1:1 contrast.',
    whyItMatters:
      "WCAG AA requires at least 3:1 for UI components — low-contrast controls are hard to see for many users, not only those with visual impairments.",
    recommendation:
      "Darken the button border and text to reach at least 3:1 contrast against its background.",
    priority: "low",
    impact: "low",
    difficulty: "easy",
  },
  {
    id: "f-mobile-nav",
    category: "mobile",
    title: "Mobile menu covers the search bar",
    explanation:
      "On screens under 400px wide, the category dropdown overlaps the search input, making it unusable without rotating the device.",
    whyItMatters:
      "Over half of ecommerce traffic is mobile. A broken core navigation element on small screens directly blocks browsing and search.",
    recommendation:
      "Test the mobile menu at 320-400px widths and adjust the dropdown's max-width and z-index so it never overlaps search.",
    priority: "high",
    impact: "high",
    difficulty: "medium",
  },
  {
    id: "f-tap-targets",
    category: "mobile",
    title: "Filter checkboxes are too small to tap reliably",
    explanation:
      "Category filter checkboxes on the shop page measure roughly 16x16px with tight spacing.",
    whyItMatters:
      "Apple and Google both recommend a minimum 44x44px tap target — smaller targets cause mis-taps and visible frustration on touch devices.",
    recommendation:
      "Increase the tappable area to at least 44x44px, even if the visible checkbox stays small, by padding the label.",
    priority: "medium",
    impact: "medium",
    difficulty: "easy",
  },
  {
    id: "f-hero-image-weight",
    category: "performance",
    title: "Hero image is a 3.8MB uncompressed PNG",
    explanation:
      "The homepage hero loads a single PNG at full camera resolution with no compression or modern format.",
    whyItMatters:
      "This one image is likely responsible for the majority of your homepage's load time on mobile connections, directly hurting bounce rate and SEO.",
    recommendation:
      "Convert to WebP/AVIF, compress to under 200KB, and serve responsive sizes via srcset.",
    priority: "high",
    impact: "high",
    difficulty: "easy",
  },
  {
    id: "f-render-blocking",
    category: "performance",
    title: "Render-blocking script delays first paint",
    explanation:
      "A synchronous third-party review-widget script loads in the <head> before any page content renders.",
    whyItMatters:
      "Visitors see a blank white screen until this script finishes loading, which increases perceived load time and abandonment.",
    recommendation:
      "Load the review widget with the `defer` attribute or move it below the fold's critical content.",
    priority: "medium",
    impact: "medium",
    difficulty: "medium",
  },
  {
    id: "f-nav-depth",
    category: "ux",
    title: "Finding a specific product takes 4+ clicks",
    explanation:
      "Reaching a specific tent model requires Home → Camping → Tents → Backpacking Tents → product, with no search shortcut surfaced.",
    whyItMatters:
      "Deep navigation paths increase the chance a visitor gives up before finding what they want, especially returning customers who already know what they need.",
    recommendation:
      'Surface the search bar more prominently and add a "Shop by Activity" mega-menu shortcut from the homepage.',
    priority: "medium",
    impact: "medium",
    difficulty: "medium",
  },
  {
    id: "f-form-errors",
    category: "ux",
    title: "Newsletter signup fails silently on invalid email",
    explanation:
      "Submitting the footer newsletter form with an invalid email shows no error message — the form just doesn't respond.",
    whyItMatters:
      "Users assume the form is broken and leave, rather than realizing they need to fix their input. Every silent failure is a lost signup.",
    recommendation:
      'Add inline validation with a clear error message, e.g. "Enter a valid email address."',
    priority: "low",
    impact: "medium",
    difficulty: "easy",
  },
]

const priorityFixes: PriorityFix[] = [
  { findingId: "f-hero-cta", rank: 1 },
  { findingId: "f-checkout-trust", rank: 2 },
  { findingId: "f-title-tag", rank: 3 },
  { findingId: "f-mobile-nav", rank: 4 },
  { findingId: "f-hero-image-weight", rank: 5 },
  { findingId: "f-alt-text", rank: 6 },
  { findingId: "f-headline-generic", rank: 7 },
  { findingId: "f-meta-description", rank: 8 },
  { findingId: "f-render-blocking", rank: 9 },
  { findingId: "f-nav-depth", rank: 10 },
  { findingId: "f-product-copy-features", rank: 11 },
  { findingId: "f-pricing-clarity", rank: 12 },
  { findingId: "f-tap-targets", rank: 13 },
  { findingId: "f-form-errors", rank: 14 },
  { findingId: "f-contrast", rank: 15 },
]

export const MOCK_REPORT: ReportData = {
  overallScore: 68,
  executiveSummary:
    "northloop-outdoor.com scored 68/100. The product catalog and brand feel are solid, but the site is losing sales at two specific moments: the homepage gives visitors no clear next step, and the checkout flow offers no reassurance right when shoppers are deciding whether to trust you with their card. Mobile navigation has a layout bug that blocks search on small screens, and a 3.8MB hero image is slowing down every first impression. Fixing the five items in the priority list below would address the highest-impact issues first.",
  categoryScores: {
    ux: 71,
    copywriting: 64,
    seo: 58,
    accessibility: 66,
    mobile: 60,
    conversion: 52,
    performance: 55,
  },
  findings,
  priorityFixes,
}

export const MOCK_REPORT_URL = "https://northloop-outdoor.com"
export const MOCK_REPORT_GENERATED_AT = new Date("2026-07-10T14:32:00Z")
