import { Check } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { PricingPlan } from "@/features/billing/data/plans"

export function PlanCard({
  plan,
  isCurrent,
  billingEnabled,
}: {
  plan: PricingPlan
  isCurrent: boolean
  billingEnabled: boolean
}) {
  return (
    <Card
      className={cn(
        "flex flex-col",
        isCurrent && "border-foreground/50 shadow-md"
      )}
    >
      <CardHeader>
        {isCurrent && (
          <Badge variant="secondary" className="mb-2 w-fit">
            Current plan
          </Badge>
        )}
        <CardTitle className="text-xl">{plan.name}</CardTitle>
        <CardDescription>{plan.description}</CardDescription>
        <div className="mt-4 flex items-baseline gap-1">
          <span className="text-3xl font-semibold tracking-tight">
            ${plan.monthlyPrice}
          </span>
          <span className="text-muted-foreground text-sm">
            {plan.priceSuffix}
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="flex flex-col gap-2.5">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm">
              <Check className="mt-0.5 size-4 shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          variant={isCurrent ? "outline" : "default"}
          disabled={isCurrent || !billingEnabled}
        >
          {isCurrent
            ? "Current plan"
            : billingEnabled
              ? plan.cta
              : "Coming soon"}
        </Button>
      </CardFooter>
    </Card>
  )
}
