import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"

import { SignInForm } from "@/features/auth/components/sign-in-form"
import { hasGoogleAuth } from "@/lib/env"
import { getSession } from "@/server/auth/get-session"

export const metadata: Metadata = {
  title: "Sign in",
}

export default async function SignInPage() {
  const session = await getSession()
  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h1 className="text-xl font-semibold">Sign in to your account</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Welcome back. Enter your details to continue.
        </p>
      </div>

      <SignInForm googleEnabled={hasGoogleAuth} />

      <p className="text-muted-foreground text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link
          href="/sign-up"
          className="text-foreground font-medium underline underline-offset-4"
        >
          Create one
        </Link>
      </p>
    </div>
  )
}
