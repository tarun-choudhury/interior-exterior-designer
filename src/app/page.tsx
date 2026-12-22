import type { Metadata } from 'next'

import ProcessSteps from '@/common/process-steps'
import CallToAction from '@/components/home/call-to-action'
import HeroCarousel from '@/components/home/hero-carousel'
import Intro from '@/components/home/intro'
import TrustStrip from '@/components/home/trust-strip'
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
  return (
    <div>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')
        }}
        type="application/ld+json"
      />
      <HeroCarousel />
      <Intro />
      <TrustStrip />
      <WhatDoWeDo />
      {/* TODO testimonials: add real customer quotes here once the business shares them, never made-up ones */}
      <section
        aria-labelledby="process-title"
        className="border-t border-60 bg-white"
      >
        <div className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
          <h2
            className="mb-10 font-serif text-3xl font-semibold sm:text-4xl"
            id="process-title"
          >
            How we work
          </h2>
          <ProcessSteps />
        </div>
      </section>
      <div className="pt-16">
        <CallToAction />
      </div>
    </div>
  )
}

export default Home
