import {
  Accessibility,
  Gauge,
  LayoutDashboard,
  PenLine,
  Search,
  ShieldCheck,
  Smartphone,
  Target,
} from "lucide-react"

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: "UX review",
    description:
      "We flag confusing navigation, unclear hierarchy, and friction points that make visitors leave before they convert.",
  },
  {
    icon: PenLine,
    title: "Copywriting analysis",
    description:
      "Headlines, CTAs, and value propositions reviewed for clarity, trust, and persuasion — not just grammar.",
  },
  {
    icon: Search,
    title: "SEO opportunities",
    description:
      "Titles, meta descriptions, heading structure, image alt text, and internal linking checked against best practice.",
  },
  {
    icon: Accessibility,
    title: "Accessibility",
    description:
      "WCAG-informed checks for contrast, labeling, and keyboard navigation so you don't lose customers — or lawsuits.",
  },
  {
    icon: Smartphone,
    title: "Mobile experience",
    description:
      "Tap targets, spacing, and responsiveness evaluated the way most of your traffic actually experiences your site.",
  },
  {
    icon: Gauge,
    title: "Performance",
    description:
      "Practical recommendations for images, fonts, scripts, and caching — the fixes that actually move the needle.",
  },
  {
    icon: Target,
    title: "Conversion optimization",
    description:
      "Forms, pricing presentation, trust signals, and calls to action reviewed for what's actually stopping a sale.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & credibility",
    description:
      "We check for the signals that make a first-time visitor feel safe handing over their email or their card.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="border-border/60 border-t">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            One audit, eight perspectives
          </h2>
          <p className="text-muted-foreground mt-4 text-lg text-balance">
            Every report covers the full picture — the same categories a $5,000
            consulting engagement would, delivered in minutes.
          </p>
        </div>

        <div className="border-border bg-border mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-card flex flex-col gap-3 p-6"
            >
              <feature.icon
                className="text-foreground size-5"
                strokeWidth={1.75}
              />
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
