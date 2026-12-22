import type { Metadata } from 'next'

import jsonData from '@/assets/json/links.json'
import CategoryTile from '@/components/catalogue/category-tile'
import { pageMetadata } from '@/helpers/site'

const description =
  'Browse past works by Interior Exterior Designer in Kolkata: kitchens, living rooms, bedrooms, false ceilings, door panelling, louvers, painting and renovation.'

export const metadata: Metadata = pageMetadata({
  title: 'Catalogue',
  description,
  path: '/catalogue'
})

interface Category {
  index: number
  title: string
  href: string
  focus?: string
}

const Catalogue = () => {
  const links = jsonData.links
  const rest: Category[] = [...links]
  const rows: Category[][] = []

  // Rows of three, or two at the end, so a new category never leaves a hole
  while (rest.length > 0)
    rows.push(rest.splice(0, rest.length === 4 || rest.length === 2 ? 2 : 3))

  return (
    <div className="overflow-hidden lg:grid lg:grid-cols-10">
      <div className="flex flex-col justify-end gap-3 bg-30 px-4 py-10 text-white sm:px-6 lg:col-span-3 lg:p-8">
        <h1 className="font-serif text-5xl font-semibold leading-none sm:text-6xl xl:text-7xl">
          Our work
        </h1>
        <p className="max-w-xl text-60-light">
          Browse past designs by room or service. Every piece is made to
          measure, so tell us what you like and we&apos;ll build it for your
          space.
        </p>
      </div>
      {rows.map((row, index) => {
        return (
          <ul
            key={row[0].index}
            className={`grid grid-cols-2 ${row.length === 3 && (index % 2 === 0 ? 'md:grid-cols-[3fr_2fr_2fr]' : 'md:grid-cols-[2fr_2fr_3fr]')} ${index === 0 ? 'lg:col-span-7' : 'lg:col-span-10'}`}
          >
            {row.map((i, position) => (
              <CategoryTile
                key={i.index}
                first={row.length === 3 && position === 0}
                focus={i.focus}
                link={i.href}
                row={index}
                title={i.title}
              />
            ))}
          </ul>
        )
      })}
    </div>
  )
}

export default Catalogue
