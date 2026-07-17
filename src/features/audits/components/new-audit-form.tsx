"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { AlertCircle, Loader2, Search } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { createAudit } from "@/features/audits/actions/create-audit"
import {
  newAuditSchema,
  type NewAuditInput,
} from "@/features/audits/schemas/audit-schema"

const ANALYSIS_STEPS = [
  "Fetching your page",
  "Extracting content and structure",
  "Running the analysis",
]

export function NewAuditForm({ defaultUrl }: { defaultUrl?: string }) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [serverError, setServerError] = React.useState<string | null>(null)

  const form = useForm<NewAuditInput>({
    resolver: zodResolver(newAuditSchema),
    defaultValues: { url: defaultUrl ?? "" },
  })

  async function onSubmit(values: NewAuditInput) {
    setServerError(null)
    setIsSubmitting(true)

    const result = await createAudit({ url: values.url })

    if (!result.success || !result.auditId) {
      setIsSubmitting(false)
      setServerError(result.error ?? "Something went wrong. Please try again.")
      return
    }

    router.push(`/dashboard/reports/${result.auditId}`)
  }

  return (
    <div className="border-border bg-card mx-auto max-w-xl rounded-xl border p-6 sm:p-8">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
          <FormField
            control={form.control}
            name="url"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Website URL</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    inputMode="url"
                    placeholder="yourwebsite.com"
                    disabled={isSubmitting}
                    autoFocus
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  We&apos;ll analyze the public page at this URL. No login or
                  install required.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {serverError && (
            <Alert variant="destructive">
              <AlertCircle className="size-4" />
              <AlertTitle>Couldn&apos;t start this audit</AlertTitle>
              <AlertDescription>{serverError}</AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="gap-2"
          >
            {isSubmitting ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Search className="size-4" />
            )}
            {isSubmitting ? "Auditing your site…" : "Run audit"}
          </Button>

          {isSubmitting && (
            <ul className="text-muted-foreground flex flex-col gap-1.5 text-sm">
              {ANALYSIS_STEPS.map((step) => (
                <li key={step} className="flex items-center gap-2">
                  <Loader2 className="size-3.5 animate-spin" />
                  {step}
                </li>
              ))}
            </ul>
          )}
        </form>
      </Form>
    </div>
  )
}
