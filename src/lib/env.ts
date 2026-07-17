import { z } from "zod"

/**
 * Server-only environment variables. Never import this module from a
 * Client Component — it will throw at build time via the `server-only`
 * import guard below.
 */
import "server-only"

const serverSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  DATABASE_URL: z.url({
    error: "DATABASE_URL must be a valid connection string",
  }),
  BETTER_AUTH_SECRET: z
    .string()
    .min(32, "BETTER_AUTH_SECRET must be at least 32 characters"),
  BETTER_AUTH_URL: z.url(),
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  OPENAI_API_KEY: z.string().optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
})

const clientSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.url(),
})

type ServerEnv = z.infer<typeof serverSchema>
type ClientEnv = z.infer<typeof clientSchema>

function parseEnv(): ServerEnv & ClientEnv {
  const parsed = serverSchema.and(clientSchema).safeParse(process.env)

  if (!parsed.success) {
    const formatted = z.prettifyError(parsed.error)
    throw new Error(
      `Invalid environment variables. Check .env against .env.example.\n${formatted}`
    )
  }

  return parsed.data
}

export const env = parseEnv()

/** True when a real OpenAI key is configured; otherwise the app falls back to the mock AI provider. */
export const hasOpenAiKey = Boolean(env.OPENAI_API_KEY)

/** True when Google OAuth credentials are configured; otherwise the Google sign-in button is hidden. */
export const hasGoogleAuth = Boolean(
  env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
)

/** True when Stripe keys are configured. Billing UI stays in "coming soon" mode until this is true. */
export const hasStripeKeys = Boolean(env.STRIPE_SECRET_KEY)
