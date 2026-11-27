import type { Metadata } from 'next'
import EcosystemPageClient from './ecosystem-page-client'

export const metadata: Metadata = {
  title: 'UEOS Ecosystem — Kawie Digital Solutions',
  description:
    'Explore all 25 UEOS modules across 7 domains — live apps, early access, and flagship combos. Book a demo for any app.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/ecosystem',
  },
}

export default function EcosystemPage() {
  return <EcosystemPageClient />
}
