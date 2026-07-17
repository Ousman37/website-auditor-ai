import type { SubscriptionPlan } from "@/generated/prisma/enums"

export type PricingPlan = {
  id: SubscriptionPlan
  name: string
  description: string
  monthlyPrice: number
  priceSuffix: string
  cta: string
  highlighted: boolean
  features: string[]
}

/**
 * Single source of truth for plan pricing and feature lists. Referenced by
 * the marketing pricing section and the dashboard billing page so copy and
 * numbers never drift out of sync. Stripe price IDs will be layered on top
 * of this list once billing is wired up.
 */
export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "FREE",
    name: "Free",
    description: "Try it out on your own site before you commit.",
    monthlyPrice: 0,
    priceSuffix: "/month",
    cta: "Start for free",
    highlighted: false,
    features: [
      "1 audit per month",
      "Overall score & executive summary",
      "UX, SEO, and accessibility findings",
      "Email support",
    ],
  },
  {
    id: "PRO",
    name: "Pro",
    description: "For founders and small teams who ship improvements weekly.",
    monthlyPrice: 49,
    priceSuffix: "/month",
    cta: "Start free trial",
    highlighted: true,
    features: [
      "Unlimited audits",
      "Full report: UX, copy, SEO, accessibility, mobile, performance, conversion",
      "Prioritized fix list with effort estimates",
      "PDF export & shareable report links",
      "Priority support",
    ],
  },
  {
    id: "TEAM",
    name: "Team",
    description: "For agencies auditing sites across multiple clients.",
    monthlyPrice: 149,
    priceSuffix: "/month",
    cta: "Talk to sales",
    highlighted: false,
    features: [
      "Everything in Pro",
      "5 team seats included",
      "Client workspaces",
      "White-label report branding",
      "Dedicated onboarding",
    ],
  },
]
