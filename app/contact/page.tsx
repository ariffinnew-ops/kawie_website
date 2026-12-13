import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/main/navbar'
import Footer from '@/components/main/footer'
import HashScroll from '@/components/home/hash-scroll'
import { ContactForm } from '@/components/main/kawie/ContactForm'
import { ContactCards } from '@/components/main/kawie/ContactCards'
import { TrainingVenue } from '@/components/main/kawie/TrainingVenue'

export const metadata: Metadata = {
  title: 'Contact Us — Kawie Digital Solutions',
  description:
    'Book a demo, request a proposal, or ask about our services. We will get back to you within 24 hours.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/contact',
  },
}

// Maps ?service= slugs (used by homepage CTAs) to form dropdown options.
const SERVICE_SLUGS: Record<string, string> = {
  demo: 'UEOS Platform Demo',
  'construction-pm': 'Construction Project Management (UEOS PM)',
  'partner-pricing': 'Partner / Reseller Pricing',
  training: 'Training & Skills Development',
  'cash-flow-demo': 'UEOS Platform Demo',
  'pr-to-grn-asset': 'UEOS Platform Demo',
  'construction-claim-ipc': 'Construction Project Management (UEOS PM)',
}

// Optional starter message for homepage path CTAs. Editable by the visitor.
const SERVICE_MESSAGES: Record<string, string> = {
  'cash-flow-demo':
    "I'd like to see the Cash Flow demo (Quotation, Invoice, Receipt, Payment Voucher, Financial Snapshot).",
  'pr-to-grn-asset': "I'd like a walkthrough of PR-to-GRN and Asset Tracking.",
  'construction-claim-ipc': "I'd like to see the Claim & IPC flow.",
}

type ContactPageProps = {
  searchParams: Promise<{ service?: string; app?: string }>
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service, app } = await searchParams
  const defaultService = service ? (SERVICE_SLUGS[service] ?? service) : undefined
  const defaultMessage = service ? SERVICE_MESSAGES[service] : undefined

  return (
    <>
      <Navbar />
      <HashScroll />

      <main id="main-content" className="min-h-dvh">
        <section className="mx-auto max-w-[1180px] px-4 pb-12 pt-16 sm:px-6">
          <p className="kd-pill">Get in touch</p>
          <h1 className="mt-4 text-balance font-heading text-5xl font-extrabold leading-none tracking-tight text-white md:text-6xl">
            Let&apos;s talk.
          </h1>
          <p className="mt-4 max-w-lg font-body text-lg leading-relaxed text-muted-foreground">
            Book a demo, request a proposal, or ask about our services. We&apos;ll get back to you
            within 24 hours.
          </p>
        </section>

        <section className="mx-auto max-w-[1180px] px-4 pb-20 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_400px]">
            <ContactForm
              defaultService={defaultService}
              defaultAppSlug={app}
              defaultMessage={defaultMessage}
            />
            <ContactCards />
          </div>
        </section>

        <TrainingVenue />

        <section
          className="relative overflow-hidden px-4 py-16 sm:px-6"
          style={{ background: 'var(--cta-gradient)' }}
        >
          <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h2 className="text-balance font-heading text-3xl font-extrabold text-white">
                Ready to get started?
              </h2>
              <p className="mt-2 font-body text-white/85">
                No hard sell — just an honest conversation.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 font-body text-sm font-semibold text-[#0b2a40] transition-transform hover:-translate-y-0.5"
            >
              Back to Home
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
