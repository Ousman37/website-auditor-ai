import {
  CreditCard,
  FileText,
  LayoutDashboard,
  PlusCircle,
  Settings,
} from "lucide-react"

export const SITE_NAME = "Website Auditor AI"

export const SITE_DESCRIPTION =
  "Paste your website URL and get a professional AI-generated audit covering UX, SEO, accessibility, mobile usability, performance, and conversion — in under a minute."

export const MARKETING_NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
] as const

export const DASHBOARD_NAV_LINKS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "New Audit", href: "/dashboard/audits/new", icon: PlusCircle },
  { label: "Reports", href: "/dashboard/reports", icon: FileText },
  { label: "Billing", href: "/dashboard/billing", icon: CreditCard },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
] as const
