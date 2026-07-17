import "server-only"

import { cache } from "react"
import { headers } from "next/headers"

import { auth } from "@/server/auth/auth"

/** Memoized per-request so layouts and pages sharing a render pass only hit the DB once. */
export const getSession = cache(async () => {
  return auth.api.getSession({
    headers: await headers(),
  })
})
