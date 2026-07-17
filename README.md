# Website Auditor AI

Paste a website URL, get a professional AI-generated audit — UX, copywriting, SEO, accessibility, mobile usability, conversion, and performance — in about a minute.

See [PROMPT.md](./PROMPT.md) for the product vision, [DECISIONS.md](./DECISIONS.md) for architecture decisions, [ROADMAP.md](./ROADMAP.md) for where this is headed, and [TASKS.md](./TASKS.md) for current status.

## Tech stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4, shadcn/ui (Radix primitives), Framer Motion
- **Database:** PostgreSQL, Prisma 7 (driver-adapter based client)
- **Auth:** Better Auth (email/password + optional Google OAuth)
- **Validation:** Zod, React Hook Form
- **AI:** OpenAI Responses API (structured output), with a heuristic mock provider used automatically when no API key is configured

## Prerequisites

- Node.js 20+
- npm
- A PostgreSQL server (local or hosted)

## Setup

```bash
npm install
cp .env.example .env
# edit .env — at minimum set DATABASE_URL and BETTER_AUTH_SECRET
# generate a secret with: openssl rand -base64 32

npm run db:push      # sync the Prisma schema to your database
npm run dev           # start the dev server at http://localhost:3000
```

Only `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `NEXT_PUBLIC_APP_URL` are required to run the app. Google OAuth, OpenAI, and Stripe are all optional — see [.env.example](./.env.example) for what each one unlocks and what happens when it's left blank.

## Scripts

| Command                           | Description                                                                         |
| --------------------------------- | ----------------------------------------------------------------------------------- |
| `npm run dev`                     | Start the development server                                                        |
| `npm run build`                   | Production build                                                                    |
| `npm run start`                   | Run the production build                                                            |
| `npm run lint`                    | ESLint                                                                              |
| `npm run typecheck`               | `tsc --noEmit`                                                                      |
| `npm run format` / `format:check` | Prettier                                                                            |
| `npm run db:push`                 | Push the Prisma schema to your database (no migration history — good for local dev) |
| `npm run db:migrate`              | Create/apply a Prisma migration                                                     |
| `npm run db:generate`             | Regenerate the Prisma client after a schema change                                  |
| `npm run db:studio`               | Open Prisma Studio                                                                  |

## Project structure

Feature-based organization — see [DECISIONS.md](./DECISIONS.md#folder-structure) for the reasoning:

```
src/
  app/                  Routes only (App Router). Thin — delegates to features/.
    (marketing)/        Landing page: hero, features, pricing, FAQ
    (auth)/              sign-in, sign-up
    dashboard/            Protected: overview, new audit, reports, billing, settings
    api/auth/[...all]/   Better Auth route handler
  components/
    ui/                  shadcn/ui primitives
    layout/, dashboard/, shared/  Cross-feature layout components
  features/               One folder per product area (marketing, auth, audits,
                          reports, billing, settings), each with its own
                          components/, schemas/, actions/, data/ as needed
  server/
    db/                  Prisma client singleton
    auth/                Better Auth config + session helper
    services/audit/      The audit pipeline (see below)
  lib/                    env validation, auth client, shared utils
  types/                  Cross-feature shared types (Report, Audit)
prisma/
  schema.prisma           User/Account/Session/Verification (Better Auth) +
                          Audit/Report/Subscription (product)
```

## The audit pipeline

`src/server/services/audit/` implements the full flow end to end:

1. **`url-validator` / `lib/url.ts`** — normalizes and validates the submitted URL (Zod)
2. **`ssrf-guard.ts`** — resolves the hostname and blocks localhost, loopback, private/link-local/reserved IP ranges, and non-http(s) schemes before any request is made
3. **`fetcher.ts`** — fetches the page with a timeout, a response size cap, content-type enforcement, and re-validates every redirect hop against the SSRF guard
4. **`extractor.ts`** — parses the HTML (via `cheerio`) into structured data: metadata, headings, images, links, forms, CTAs
5. **`ai-provider.ts`** — returns the real OpenAI-backed provider if `OPENAI_API_KEY` is set, otherwise a heuristic **mock provider** that reacts to the actual crawled content (not static placeholder text). Every stored report records which provider generated it (`generatedBy: "mock"` or a model id)
6. **`report-schema.ts`** — the Zod schema every AI response (real or mock) is validated against before it's ever persisted or rendered
7. **`pipeline.ts`** — orchestrates the above; called from the `createAudit` server action, which persists the `Audit` and `Report` rows

## Current limitations / what's mocked

- **AI analysis** falls back to a rules-based mock provider unless `OPENAI_API_KEY` is set. The mock is clearly labeled in the database and UI — it is not presented as a real AI result.
- **Billing/Stripe** is not implemented. The database has a `Subscription` model and the billing UI shows real plan data, but upgrade buttons are disabled until Stripe keys are configured (`hasStripeKeys` in `lib/env.ts`).
- **PDF export, shareable links, and monitoring** (Roadmap Phase 2+) are not built yet.

## Deployment

Designed for Vercel + a hosted Postgres provider (Neon, Supabase, Vercel Postgres, etc.). Set the same environment variables from `.env.example` in your hosting provider's dashboard, then run `npm run db:migrate deploy` (or `db:push` for a quick start) against the production database before the first deploy.
# website-auditor-ai
