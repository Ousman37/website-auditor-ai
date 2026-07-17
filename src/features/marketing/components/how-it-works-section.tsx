import { FileSearch, Link2, Sparkles } from "lucide-react"

const STEPS = [
  {
    icon: Link2,
    step: "01",
    title: "Paste your URL",
    description:
      "Drop in your homepage or landing page URL. No install, no tracking script, no setup.",
  },
  {
    icon: FileSearch,
    step: "02",
    title: "We crawl and extract",
    description:
      "Our pipeline safely fetches your public page and extracts content, structure, metadata, and CTAs.",
  },
  {
    icon: Sparkles,
    step: "03",
    title: "Get your report",
    description:
      "Within about a minute, you get a scored report with prioritized, explained, actionable fixes.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-border/60 border-t">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            How it works
          </h2>
          <p className="text-muted-foreground mt-4 text-lg text-balance">
            Three steps between you and a professional audit of your site.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.step} className="flex flex-col gap-4">
              <div className="border-border bg-card flex size-11 items-center justify-center rounded-lg border">
                <step.icon className="size-5" strokeWidth={1.75} />
              </div>
              <div>
                <span className="text-muted-foreground text-xs font-medium">
                  Step {step.step}
                </span>
                <h3 className="mt-1 font-semibold">{step.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
