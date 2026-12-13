import type { Metadata } from 'next'
import Navbar from '@/components/main/navbar'
import Footer from '@/components/main/footer'
import HashScroll from '@/components/home/hash-scroll'
import Hero from '@/components/home/hero'
import StatsStrip from '@/components/home/stats-strip'
import SystemsGap from '@/components/home/systems-gap'
import Paths from '@/components/home/paths'
import SmeFlow from '@/components/home/sme-flow'
import SixModules from '@/components/home/six-modules'
import EcosystemTeaser from '@/components/home/ecosystem-teaser'
import PlatformOffer from '@/components/home/platform-offer'
import BuildConsultTrain from '@/components/home/build-consult-train'
import Industries from '@/components/home/industries'
import BeforeAfter from '@/components/home/before-after'
import TrustStrip from '@/components/home/trust-strip'
import Faq from '@/components/home/faq'
import { CtaStrip } from '@/components/brand/cta-strip'

export const metadata: Metadata = {
  title: 'Kawie Digital Solutions Sdn Bhd — UEOS Platform, Custom Software & Training',
  description:
    'Run your business. Know your numbers. UEOS for new companies and growing SMEs — PR, PO and invoice are auto-created by the system. See where your cash stands. Kawie Digital, Cyberjaya.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.kawie-digital.com',
  },
  openGraph: {
    title: 'Kawie Digital Solutions Sdn Bhd',
    description:
      'Run your business. Know your numbers. UEOS for starters and SMEs — PR, PO and invoice auto-created, from Kawie Digital in Cyberjaya.',
    type: 'website',
    locale: 'en_MY',
    siteName: 'Kawie Digital Solutions',
    url: 'https://www.kawie-digital.com',
  },
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <HashScroll />
      <main id="main-content">
        <Hero />
        <SystemsGap />
        <Paths />
        <StatsStrip />
        <SmeFlow />
        <SixModules />
        <EcosystemTeaser />
        <PlatformOffer />
        <BuildConsultTrain />
        <Industries />
        <BeforeAfter />
        <TrustStrip />
        <Faq />
        <CtaStrip />
      </main>
      <Footer />
    </>
  )
}
