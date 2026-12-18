import type { Metadata } from 'next'

import jsonData from '@/assets/json/links.json'
import Option from '@/components/catalogue/option'
import { pageMetadata } from '@/helpers/site'

const description =
  'Browse past works by Interior Exterior Designer in Kolkata: kitchens, living rooms, bedrooms, false ceilings, door panelling, louvers, painting and renovation.'

export const metadata: Metadata = pageMetadata({
  title: 'Catalogue',
  description,
  path: '/catalogue'
})

const Catalogue = () => {
  const links = jsonData.links

  return (
    <div className="mx-auto max-w-site px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-10 flex max-w-2xl flex-col gap-3">
        <h1 className="font-serif text-4xl font-semibold sm:text-5xl">
          Our work
        </h1>
        <p className="text-lg text-30-light">
          Browse past designs by room or service. Every piece is made to
          measure, so tell us what you like and we&apos;ll build it for your
          space.
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3 lg:gap-x-6 xl:grid-cols-4">
        {links.map((i) => {
          return (
            <li key={i.index}>
              <Option categoryName={i.title} link={i.href} />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default Catalogue
