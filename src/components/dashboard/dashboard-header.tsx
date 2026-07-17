"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Logo } from "@/components/shared/logo"
import { DashboardNav } from "@/components/dashboard/dashboard-sidebar"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { NavUser } from "@/components/dashboard/nav-user"
import { DASHBOARD_NAV_LINKS } from "@/lib/constants"

interface DashboardHeaderProps {
  user: {
    name: string
    email: string
    image?: string | null
  }
}

function useCurrentPageTitle() {
  const pathname = usePathname()
  const match = [...DASHBOARD_NAV_LINKS]
    .sort((a, b) => b.href.length - a.href.length)
    .find((link) =>
      link.href === "/dashboard"
        ? pathname === "/dashboard"
        : pathname.startsWith(link.href)
    )
  return match?.label ?? "Dashboard"
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const [open, setOpen] = React.useState(false)
  const title = useCurrentPageTitle()

  return (
    <header className="border-border/60 bg-background/80 sticky top-0 z-40 flex h-16 items-center gap-4 border-b px-4 backdrop-blur-md sm:px-6">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64">
          <SheetHeader>
            <SheetTitle asChild>
              <Logo />
            </SheetTitle>
          </SheetHeader>
          <div className="px-4" onClick={() => setOpen(false)}>
            <DashboardNav />
          </div>
        </SheetContent>
      </Sheet>

      <h1 className="flex-1 truncate text-sm font-semibold sm:text-base">
        {title}
      </h1>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        <NavUser user={user} />
      </div>
    </header>
  )
}
