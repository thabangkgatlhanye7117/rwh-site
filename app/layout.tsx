import type { Metadata, Viewport } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StickyCTA from '@/components/StickyCTA'
import RunnerLoader from '@/components/RunnerLoader'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'RWH | Running With the Homies', template: '%s | RWH' },
  description: 'A free, social run club in Meadowlands, Soweto. Every Wednesday and Saturday. All paces, all levels, coffee after.',
  openGraph: {
    title: 'RWH | Running With the Homies',
    description: 'A free, social run club in Meadowlands, Soweto. Miles. Shared.',
    images: ['/photos/crew-street.webp'],
    type: 'website',
    locale: 'en_ZA',
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0a0a0a' }

// Skip the loader on repeat visits in the same session, before first paint.
const seenScript = `try{if(sessionStorage.getItem('rwh-seen'))document.documentElement.setAttribute('data-seen','1')}catch(e){}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Space+Grotesk:wght@300;400;500;700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: seenScript }} />
      </head>
      <body>
        <RunnerLoader />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyCTA />
      </body>
    </html>
  )
}
