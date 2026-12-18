import { type EmblaOptionsType } from 'embla-carousel'
import type { Metadata } from 'next'

import CallToAction from '@/components/home/call-to-action'
import Catchphrase from '@/components/home/catchphrase'
import CustomerBrands from '@/components/home/customer-brands'
import EmblaCarousel from '@/components/home/hero-carousel'
import WhatDoWeDo from '@/components/home/what-do-we-do'
import { description, siteName, siteUrl } from '@/helpers/site'

export const metadata: Metadata = {
  alternates: { canonical: '/' }
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: siteName,
  description,
  url: siteUrl,
  image: `${siteUrl}/opengraph-image`,
  email: 'tarun.choudhury@interior-designers.in',
  telephone: ['+91 90079 92282', '+91 97481 13277'],
  // Same address as ourLocation in about-us.json
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'BG 165/1, Jorakhana, Hanapara, Krishnapur',
    addressLocality: 'Kolkata',
    addressRegion: 'West Bengal',
    postalCode: '700102',
    addressCountry: 'IN'
  },
  areaServed: { '@type': 'City', name: 'Kolkata' }
  // TODO add openingHoursSpecification once the opening hours are confirmed
}

const Home = () => {
  const options: EmblaOptionsType = { dragFree: true, loop: true }
  const slideCount = 12
  const slides = Array.from(Array(slideCount).keys())
  return (
    <main className="mb-10 min-h-screen">
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')
        }}
        type="application/ld+json"
      />
      <EmblaCarousel options={options} slides={slides} />
      <div className="flex flex-col items-center justify-between gap-10 p-4 pt-0 sm:gap-20 sm:p-10 md:p-20 md:pt-0">
        <Catchphrase />
        <CustomerBrands />
        <WhatDoWeDo />
        <CallToAction />
      </div>
    </main>
  )
}

export default Home
