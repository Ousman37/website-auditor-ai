import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQS = [
  {
    question: "How is this different from Google PageSpeed Insights?",
    answer:
      "PageSpeed Insights only measures technical performance. We cover UX, copywriting, SEO, accessibility, mobile usability, conversion, and performance together — and explain why each issue matters for your business, not just your Lighthouse score.",
  },
  {
    question: "Do I need to install anything on my site?",
    answer:
      "No. We only fetch and analyze the public page you submit, the same way a visitor's browser would. There's no script, plugin, or account access required on your end.",
  },
  {
    question: "What sites can I audit?",
    answer:
      "Any publicly accessible website — marketing pages, landing pages, ecommerce storefronts, and SaaS product pages. We can't audit pages that require a login or that live on a private/internal network.",
  },
  {
    question: "How long does an audit take?",
    answer:
      "Most audits complete in under a minute. Larger or slower-loading pages can take a bit longer since we wait for the real page content before analyzing it.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Pro and Team plans are billed monthly with no long-term contract. You can cancel from your billing settings at any time and keep access until the end of your current period.",
  },
  {
    question: "Is my data kept private?",
    answer:
      "We only store the public content we extract from the page you submit and the report we generate from it. We don't sell your data, and audits are visible only to your account.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="border-border/60 border-t">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-10 w-full">
          {FAQS.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
