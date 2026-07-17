"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const TRUST_POINTS = [
  "No credit card required",
  "Results in under a minute",
  "Built for US businesses",
]

export function HeroSection() {
  const router = useRouter()
  const [url, setUrl] = React.useState("")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = url.trim() ? `?url=${encodeURIComponent(url.trim())}` : ""
    router.push(`/sign-up${params}`)
  }

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="border-border bg-muted/60 text-muted-foreground mx-auto mb-6 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
            AI-powered website audits
          </span>

          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Find out what&apos;s costing you customers —{" "}
            <span className="text-muted-foreground">in one minute.</span>
          </h1>

          <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-lg text-balance">
            Paste your website URL and get a professional audit covering UX,
            SEO, accessibility, mobile usability, performance, and conversion —
            written like advice from a senior consultant, not a generic
            checklist.
          </p>

          <form
            onSubmit={handleSubmit}
            className="border-border bg-card mx-auto mt-10 flex max-w-xl flex-col gap-2 rounded-xl border p-2 shadow-sm sm:flex-row"
          >
            <Input
              type="text"
              inputMode="url"
              placeholder="yourwebsite.com"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              className="h-11 border-0 shadow-none focus-visible:ring-0"
              aria-label="Website URL"
            />
            <Button type="submit" size="lg" className="h-11 gap-1.5">
              Audit my website
              <ArrowRight className="size-4" />
            </Button>
          </form>

          <div className="text-muted-foreground mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            {TRUST_POINTS.map((point) => (
              <span key={point} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4" />
                {point}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
