import { Logo } from "@/components/shared/logo"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="mb-8">
        <Logo />
      </div>
      <div className="border-border bg-card w-full max-w-sm rounded-xl border p-6 shadow-sm sm:p-8">
        {children}
      </div>
    </div>
  )
}
