import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'

import Footer from '@/common/footer'
import Nav from '@/common/nav'
import WhatsappButton from '@/common/whatsapp-button'
import {
  description,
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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Custom Furniture and Interiors in Kolkata`,
    template: `%s | ${siteName}`
  },
  description,
  applicationName: siteName,
  robots,
  openGraph: {
    ...openGraph,
    title: siteName,
    description,
    url: '/'
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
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
        className={`${cormorant.variable} ${inter.variable} bg-60-light font-sans text-60-dark`}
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
