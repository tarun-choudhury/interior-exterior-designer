import Link from 'next/link'

import jsonData from '@/assets/json/links.json'
import ArrowRightIcon from '@/assets/svg/arrow-right-icon'
import Option from '@/components/catalogue/option'

const WhatDoWeDo = () => {
  const links = jsonData.links
  const featured = ['kitchen', 'living-room', 'bed-room', 'dressing-room']

  return (
    <section
      aria-labelledby="services-title"
      className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-col gap-2">
        <h2
          className="font-serif text-3xl font-semibold sm:text-4xl"
          id="services-title"
        >
          What we make
        </h2>
        <p className="max-w-2xl text-30-light">
          On demand plywood and wooden furniture for every room, plus false
          ceilings, door panelling, louvers, painting and full renovations.
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
        {links
          .filter((i) => featured.includes(i.href))
          .map((i) => (
            <li key={i.index}>
              <Option categoryName={i.title} heading="h3" link={i.href} />
            </li>
          ))}
      </ul>
      <Link
        className="mt-8 inline-flex min-h-12 items-center gap-2 font-medium text-30 underline underline-offset-4 hover:text-30-dark"
        href="/catalogue"
      >
        See all {links.length} categories
        <ArrowRightIcon className="size-4" />
      </Link>
    </section>
  )
}

export default WhatDoWeDo
