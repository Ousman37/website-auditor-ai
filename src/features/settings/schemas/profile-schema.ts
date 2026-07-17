import { z } from "zod"

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
})

export type ProfileInput = z.infer<typeof profileSchema>
