import { z } from "zod"

import { normalizeUrlInput } from "@/lib/url"

export const newAuditSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1, "Enter a website URL")
    .transform(normalizeUrlInput)
    .pipe(
      z
        .url({ error: "Enter a valid website URL, like example.com" })
        .refine((value) => {
          try {
            return ["http:", "https:"].includes(new URL(value).protocol)
          } catch {
            return false
          }
        }, "Only http and https URLs are supported")
    ),
})

export type NewAuditInput = z.infer<typeof newAuditSchema>
