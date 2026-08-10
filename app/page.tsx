import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { UniversityPartners } from "@/components/university-partners"
import { ServicesSection } from "@/components/services-section"
import { LogoMarquee } from "@/components/logo-marquee"
import { Pricing } from "@/components/pricing"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"

export const dynamic = "force-static"

export default function Page() {
  const agencyStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://brightcastagency.com/#organization",
    name: "Bright Cast Agency",
    alternateName: "BrightCast Agency",
    url: "https://brightcastagency.com",
    logo: "https://brightcastagency.com/bright-cast-logo.png",
    description:
      "Bright Cast Agency is a premier global agency providing strategic guidance, university partnership networks, hot liquid-glass digital experiences, and visionary executive media casting.",
    knowsAbout: [
      "Strategic Executive Guidance",
      "Global University Partnerships",
      "Tertiary Education Admissions & Course Advisory",
      "Liquid Glass Web Engineering",
      "Global Brand Casting",
      "Predictive Market Intelligence",
      "Executive Board Advisory",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "contact@brightcastagency.com",
      contactType: "executive consultation",
    },
  }

  return (
    <>
      <main className="min-h-screen text-slate-100 bg-[#07080e] selection:bg-amber-500 selection:text-black">
        <SiteHeader />
        <Hero />
        <Features />
        <UniversityPartners />
        <ServicesSection />
        <LogoMarquee />
        <Pricing />
        <AppverseFooter />
      </main>

      {/* JSON-LD structured data */}
      <Script
        id="brightcast-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(agencyStructuredData),
        }}
      />
    </>
  )
}

