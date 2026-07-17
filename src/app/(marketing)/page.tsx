import { HeroSection } from "@/features/marketing/components/hero-section"
import { FeaturesSection } from "@/features/marketing/components/features-section"
import { HowItWorksSection } from "@/features/marketing/components/how-it-works-section"
import { PricingSection } from "@/features/marketing/components/pricing-section"
import { FaqSection } from "@/features/marketing/components/faq-section"
import { FinalCtaSection } from "@/features/marketing/components/final-cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  )
}
