"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { Logo } from "@/components/shared/logo"
import { cn } from "@/lib/utils"
import { DASHBOARD_NAV_LINKS } from "@/lib/constants"

export function DashboardNav() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-1">
      {DASHBOARD_NAV_LINKS.map((link) => {
        const isActive =
          link.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(link.href)

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
            )}
          >
            <link.icon className="size-4" strokeWidth={2} />
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}

export function DashboardSidebar() {
  return (
    <aside className="border-border/60 hidden w-60 shrink-0 flex-col border-r px-4 py-6 md:flex">
      <div className="mb-8 px-1">
        <Logo className="text-sm" />
      </div>
      <DashboardNav />
    </aside>
  )
}
