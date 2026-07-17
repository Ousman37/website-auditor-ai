import Link from "next/link"
import { Sparkle } from "lucide-react"

import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2 font-semibold tracking-tight",
        className
      )}
    >
      <span className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-md">
        <Sparkle className="size-4" strokeWidth={2.5} />
      </span>
      <span>Website Auditor AI</span>
    </Link>
  )
}
