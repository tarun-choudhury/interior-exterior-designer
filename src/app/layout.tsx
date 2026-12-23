import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import localFont from 'next/font/local'
import { Toaster } from 'react-hot-toast'

import Footer from '@/common/footer'
import Nav from '@/common/nav'
import WhatsappButton from '@/common/whatsapp-button'
import {
  description,
  homeTitle,
  openGraph,
  robots,
  siteName,
  siteUrl
} from '@/helpers/site'
import './globals.css'

const cormorant = Cormorant_Garamond({
  weight: ['500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-display'
})
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body'
})
// Only the rupee sign of Inter, without it every price downloads the whole 83 KB latin-ext file
const rupee = localFont({
  src: '../assets/fonts/inter-rupee.woff2',
  weight: '100 900',
  declarations: [{ prop: 'unicode-range', value: 'U+20B9' }],
  adjustFontFallback: false,
  preload: false,
  variable: '--font-rupee'
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: `%s | ${siteName}`
  },
  description,
  applicationName: siteName,
  robots,
  // Only used when the domain isn't verified through DNS
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  openGraph: {
    ...openGraph,
    title: homeTitle,
    description,
    url: '/'
  },
  twitter: {
    card: 'summary_large_image',
    title: homeTitle,
    description
  }
}

const RootLayout = ({
  children
}: Readonly<{
  children: React.ReactNode
}>) => {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${inter.variable} ${rupee.variable} bg-60-light font-sans text-60-dark`}
      >
        <a
          className="sr-only z-50 bg-30 px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          href="#main-content"
        >
          Skip to content
        </a>
        <Nav />
        <div className="flex min-h-screen flex-col pt-16">
          <main className="flex-1" id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </div>
        <WhatsappButton />
        <Toaster />
      </body>
    </html>
  )
}

export default RootLayout
