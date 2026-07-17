import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"

import { SignUpForm } from "@/features/auth/components/sign-up-form"
import { hasGoogleAuth } from "@/lib/env"
import { getSession } from "@/server/auth/get-session"

export const metadata: Metadata = {
  title: "Create your account",
}

export default async function SignUpPage() {
  const session = await getSession()
  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h1 className="text-xl font-semibold">Create your account</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Start with a free audit. No credit card required.
        </p>
      </div>

      <SignUpForm googleEnabled={hasGoogleAuth} />

      <p className="text-muted-foreground text-center text-sm">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="text-foreground font-medium underline underline-offset-4"
        >
          Sign in
        </Link>
      </p>
    </div>
  )
}
