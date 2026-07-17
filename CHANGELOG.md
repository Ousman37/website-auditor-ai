# CHANGELOG.md

All notable changes to this project will be documented in this file.

This project follows a simple changelog format inspired by _Keep a Changelog_.

---

# [Unreleased]

## Added

- Next.js 15 (App Router) application with TypeScript strict mode, Tailwind CSS v4, and shadcn/ui (Radix primitives)
- Feature-based folder architecture (`app/`, `components/`, `features/`, `server/`, `lib/`, `types/`, `prisma/`)
- Prisma 7 schema (driver-adapter based client) with `User`, `Account`, `Session`, `Verification`, `Audit`, `Report`, and `Subscription` models — UUID ids, timestamps, indexes, enums for audit/subscription status
- Better Auth integration: email/password authentication, optional Google OAuth (auto-disabled when credentials aren't configured), Prisma adapter, protected dashboard layout
- Zod-validated environment configuration (`src/lib/env.ts`) that fails fast on missing/invalid variables
- Marketing site: landing page with hero, features, how-it-works, pricing, and FAQ sections, plus header and footer
- Dashboard shell: responsive sidebar/header, overview page with stats and recent audits, New Audit, Reports (list + detail), Billing, and Settings pages
- New Audit form (React Hook Form + Zod) with URL normalization, loading state, and error handling
- Full audit pipeline: SSRF-guarded URL fetcher (blocks localhost/private/link-local/reserved IPs, non-http(s) schemes, and re-validates redirects), HTML extractor (metadata, headings, images, links, forms, CTAs), and an `AiAuditProvider` interface with a heuristic mock implementation (default) and a real OpenAI Responses API implementation (activates when `OPENAI_API_KEY` is set)
- Report UI: overall score gauge, category scores, findings grouped by category with priority/impact/difficulty, and a prioritized fix list — renders both live audit data and a hand-written realistic sample report
- Response validation: every AI-generated report (mock or real) is checked against a Zod schema before it is persisted
- Billing page displaying real plan data (shared with the marketing pricing section) with upgrade actions disabled until Stripe is configured
- `.env.example` documenting every environment variable and what happens when optional ones are left unset

## Changed

- Replaced the default `create-next-app` landing page with the marketing site described above

## Fixed

- Corrected several shadcn/ui-generated components (`Tabs`, `Separator`, `Accordion`, `Dialog`, `Sheet`, `NavigationMenu`, `Switch`) whose Tailwind class names referenced non-existent bare `data-*` variants (e.g. `data-horizontal:`, `data-active:`) instead of the actual Radix `data-state`/`data-orientation` attribute values — most visibly, this broke the Tabs component's layout entirely

## Removed

- Nothing yet.

---

# [0.1.0] - Initial Foundation

## Added

### Documentation

- Added `PROMPT.md`
- Added `ROADMAP.md`
- Added `TASKS.md`
- Added `DECISIONS.md`
- Added `CHANGELOG.md`

### Project Setup

- Created Next.js 15 application
- Configured TypeScript
- Configured Tailwind CSS
- Installed shadcn/ui
- Configured ESLint
- Configured Prettier

### Design System

- Base layout
- Theme provider
- Typography
- Buttons
- Cards
- Inputs
- Navigation

---

# Future Release Template

# [Version] - YYYY-MM-DD

## Added

-

## Changed

-

## Fixed

-

## Removed

-

---

# Release Rules

When making changes:

### Added

Use when introducing:

- New features
- New pages
- New APIs
- New components

### Changed

Use when improving:

- Existing functionality
- UI
- Performance
- Documentation

### Fixed

Use when correcting:

- Bugs
- Accessibility issues
- Security issues
- Performance problems

### Removed

Use when deleting:

- Deprecated code
- Old components
- Unused dependencies

---

# Versioning

Follow Semantic Versioning.

## MAJOR

Breaking changes.

Example:

2.0.0

---

## MINOR

New features.

Example:

1.3.0

---

## PATCH

Bug fixes.

Example:

1.3.2

---

# Development Notes

- Keep entries concise and descriptive.
- Group related changes together.
- Update this file whenever functionality changes.
- Never rewrite or delete previous release history.
- Preserve chronological order, with the newest releases at the top.

This file should provide a clear history of how the project has evolved over time.
