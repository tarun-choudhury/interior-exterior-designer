import type { Metadata } from 'next'

import categoriesData from '@/assets/json/categories.json'
import jsonData from '@/assets/json/links.json'
import StructuredData from '@/common/structured-data'
import CategoryTile from '@/components/catalogue/category-tile'
import { pageMetadata, siteUrl } from '@/helpers/site'

const title = 'Interior Design Catalogue, Kolkata'
const description =
  'Browse modular kitchens, wardrobes, TV units, dining sets, false ceilings and wall louvers by Interior Exterior Designer in Kolkata, all made to measure.'

export const metadata: Metadata = pageMetadata({
  title,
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

  const itemList = {
    '@type': 'ItemList',
    itemListElement: categoriesData.categories.map((i, index) => {
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: i.heading,
        url: `${siteUrl}/catalogue/${i.href}`
      }
    })
  }

  return (
    <div className="door-wall grid grid-cols-1 gap-1 overflow-hidden bg-60-light lg:grid-cols-[var(--heading)_1fr]">
      <StructuredData
        crumbs={[{ name: 'Catalogue', path: '/catalogue' }]}
        description={description}
        name={title}
        page={{ mainEntity: itemList }}
        path="/catalogue"
        type="CollectionPage"
      />
      <div className="flex flex-col justify-end gap-3 bg-30 px-4 py-10 text-white sm:px-6 lg:p-8">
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
            className={`door-row grid grid-cols-[1fr_var(--half)] gap-1 ${row.length === 3 && (index % 2 === 0 ? 'md:grid-cols-[1fr_repeat(2,var(--narrow))]' : 'md:grid-cols-[repeat(2,var(--narrow))_1fr]')} ${index === 0 ? 'lg:grid-cols-[1fr_repeat(2,var(--narrow-first))]' : 'lg:col-span-2'}`}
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
