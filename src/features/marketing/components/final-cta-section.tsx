import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"

export function FinalCtaSection() {
  return (
    <section className="border-border/60 border-t">
      <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          See what your website is missing
        </h2>
        <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-lg text-balance">
          Your first audit is free. No credit card, no meetings — just a clear
          list of what to fix first.
        </p>
        <Button size="lg" asChild className="mt-8 gap-1.5">
          <Link href="/sign-up">
            Audit my website
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
