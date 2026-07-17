import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { PlanCard } from "@/features/billing/components/plan-card"
import { PRICING_PLANS } from "@/features/billing/data/plans"
import { hasStripeKeys } from "@/lib/env"
import { getSession } from "@/server/auth/get-session"

export const metadata: Metadata = { title: "Billing" }

export default async function BillingPage() {
  const session = await getSession()
  if (!session) redirect("/sign-in")

  const currentPlan = (session.user.plan ?? "free").toUpperCase()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Billing</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Manage your plan and payment details.
        </p>
      </div>

      {!hasStripeKeys && (
        <Alert>
          <AlertTitle>Billing isn&apos;t live yet</AlertTitle>
          <AlertDescription>
            Payments aren&apos;t connected in this environment. Everyone is on
            the Free plan for now — upgrade buttons will activate once Stripe is
            configured.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {PRICING_PLANS.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            isCurrent={plan.id === currentPlan}
            billingEnabled={hasStripeKeys}
          />
        ))}
      </div>
    </div>
  )
}
