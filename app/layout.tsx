import type { Metadata } from 'next'
import { Sora, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ViewTracker } from '@/components/view-tracker'
import './globals.css'

const sora = Sora({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-sora',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.kawie-digital.com'),
  title: 'Kawie Digital Solutions Sdn Bhd — Custom Software, UEOS & Training',
  description:
    'Cyberjaya-based technology partner for custom software, enterprise platforms, UEOS, and hands-on workforce training.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background" data-scroll-behavior="smooth">
      <body className={`${sora.variable} ${manrope.variable} font-sans antialiased`}>
        {children}
        <ViewTracker />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
