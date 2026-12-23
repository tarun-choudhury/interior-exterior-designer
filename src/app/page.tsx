import type { Metadata } from 'next'

import ProcessSteps from '@/common/process-steps'
import StructuredData from '@/common/structured-data'
import CallToAction from '@/components/home/call-to-action'
import HeroCarousel from '@/components/home/hero-carousel'
import Intro from '@/components/home/intro'
import TrustStrip from '@/components/home/trust-strip'
import WhatDoWeDo from '@/components/home/what-do-we-do'
import { description, homeTitle } from '@/helpers/site'

export const metadata: Metadata = {
  alternates: { canonical: '/' }
}

const Home = () => {
  return (
    <div>
      <StructuredData
        description={description}
        name={homeTitle}
        path="/"
        type="WebPage"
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
