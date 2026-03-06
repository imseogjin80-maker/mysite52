import { SiteHeader } from "@/components/sections/site-header"
import { HeroSection } from "@/components/sections/hero-section"
import { LiveStatusSection } from "@/components/sections/live-status-section"
import { RealtimeTickerSection } from "@/components/sections/realtime-ticker-section"
import { ServiceOverviewSection } from "@/components/sections/service-overview-section"
import { TrustSection } from "@/components/sections/trust-section"
import { ProcessFlowSection } from "@/components/sections/process-flow-section"
import { FaqSection } from "@/components/sections/faq-section"
import { ConsultationSection } from "@/components/sections/consultation-section"
import { SiteFooter } from "@/components/sections/site-footer"
import { MobileStickyCta } from "@/components/sections/mobile-sticky-cta"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="pb-16 md:pb-0">
        <HeroSection />
        <LiveStatusSection />
        <RealtimeTickerSection />
        <div id="services">
          <ServiceOverviewSection />
        </div>
        <TrustSection />
        <div id="process">
          <ProcessFlowSection />
        </div>
        <div id="faq">
          <FaqSection />
        </div>
        <div id="contact">
          <ConsultationSection />
        </div>
      </main>
      <SiteFooter />
      <MobileStickyCta />
    </>
  )
}
