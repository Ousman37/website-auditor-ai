# Website Auditor AI — TASKS.md

## Vision

Build the best AI-powered website auditing platform for businesses.

The MVP should solve one problem exceptionally well:
Generate a professional website audit from a URL.

---

# Current Sprint (Sprint 1) — Status: Foundation & MVP shell complete

> Updated after the initial foundation build. Checkboxes reflect what is
> actually implemented and verified (lint + typecheck + build + live
> end-to-end browser run), not aspirational status.

## Foundation

- [x] Create Next.js 15 project
- [x] Configure TypeScript (strict mode)
- [x] Configure Tailwind CSS (v4)
- [x] Install shadcn/ui
- [x] Configure ESLint & Prettier
- [x] Create folder structure (feature-based)
- [x] Configure environment variables (Zod-validated in `src/lib/env.ts`)

---

## Authentication

- [x] Email/password authentication (Better Auth)
- [x] Google authentication (wired up; inactive until `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` are set — button hides automatically otherwise)
- [x] Protected dashboard (server-side session check, redirects anonymous users)
- [x] User profile (name update on Settings page)

---

## Database

- [x] Prisma (v7, driver-adapter based client)
- [x] PostgreSQL
- [x] User model (+ Account/Session/Verification for Better Auth)
- [x] Audit model
- [x] Report model
- [x] Subscription model

---

## Landing Page

- [x] Hero
- [x] Features section
- [x] How It Works
- [ ] Testimonials — intentionally deferred (no real customers yet; deferred rather than fabricating quotes)
- [x] Pricing
- [x] FAQ
- [x] Header
- [x] Footer

---

## Dashboard

- [x] Sidebar (responsive, collapses to a Sheet on mobile)
- [x] Header (user menu, theme toggle)
- [x] Dashboard Home (stats, recent audits, empty state)
- [x] New Audit
- [x] Reports (list + detail)
- [x] Billing (plan display; Stripe checkout not implemented — see below)
- [x] Settings

---

## Website Audit

### URL Input

- [x] URL validation (Zod, client + server)
- [x] Loading state
- [x] Error handling

### Crawl Website

- [x] Fetch homepage HTML (SSRF-guarded, timeout, size cap, content-type check)
- [x] Extract metadata (title, meta description, lang, viewport)
- [x] Extract headings
- [x] Extract images (+ alt text coverage)
- [x] Extract links (+ internal/external)
- [x] Extract forms and CTAs (beyond original scope — needed for conversion findings)

---

## AI Analysis

Generate:

- [x] Executive Summary
- [x] UX Analysis
- [x] Copy Analysis
- [x] SEO Analysis
- [x] Accessibility Analysis
- [x] Mobile Analysis
- [x] Performance Suggestions
- [x] Conversion Suggestions

Implemented via a provider interface (`AiAuditProvider`) with two implementations:
a heuristic **mock provider** (default; reacts to real crawled content, clearly
labeled `generatedBy: "mock"`) and a real **OpenAI provider** (activates
automatically when `OPENAI_API_KEY` is set). Every response — mock or real —
is validated against a Zod schema before it's stored.

---

## Report

- [x] Overall Score
- [x] Category Scores
- [x] Priority Fixes
- [x] Recommendations (title/explanation/why-it-matters/fix/priority/impact/difficulty per finding)
- [ ] Download PDF — not built (Roadmap Phase 2)
- [ ] Copy Report — not built
- [ ] Share Report — not built (Roadmap Phase 2)

---

## Billing

- [ ] Stripe Integration — explicitly out of scope for this pass; `Subscription` model and plan data exist, upgrade buttons are disabled with a "coming soon" state until Stripe keys are configured
- [x] Free Plan (data + UI)
- [x] Pro Plan (data + UI)
- [x] Team Plan (data + UI)

---

## Polish

- [~] Loading states — spinner-based (button + inline loading list) rather than shimmer skeleton screens; skeleton component is installed but not yet used
- [x] Empty States
- [x] Toast Notifications (Sonner)
- [x] Animations (Framer Motion — used sparingly: hero entrance only)
- [x] Responsive Design (verified at mobile viewport)
- [x] Dark Mode (verified)

---

# Future Features

## Version 2

- [ ] Weekly Website Monitoring
- [ ] Email Reports
- [ ] Competitor Comparison
- [ ] Lighthouse Integration
- [ ] PageSpeed Insights Integration
- [ ] Google Search Console Integration

---

## Version 3

- [ ] AI Website Redesign
- [ ] AI Landing Page Generator
- [ ] AI Copywriter
- [ ] AI SEO Optimizer
- [ ] AI Heatmap Predictions

---

## Version 4

- [ ] Agency Dashboard
- [ ] White Label Reports
- [ ] Team Collaboration
- [ ] Client Portal
- [ ] Public API

---

# Definition of Done

A task is complete only when:

- It is fully functional.
- It is responsive.
- It has loading states.
- It has proper error handling.
- It follows accessibility best practices.
- It is fully typed with TypeScript.
- It is production ready.
