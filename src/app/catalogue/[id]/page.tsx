import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import jsonData from '@/assets/json/categories.json'
import linksData from '@/assets/json/links.json'
import StructuredData from '@/common/structured-data'
import CategoryInfo from '@/components/catalogue/category-info'
import CategoryItems from '@/components/catalogue/category-items'
import getItemsByCat from '@/helpers/get-items'
import { pageMetadata, siteUrl } from '@/helpers/site'
import { businessId, serviceId } from '@/helpers/structured-data'

interface PageProps {
  params: Promise<{
    id: string
  }>
}

// Rebuild each category page at most every 5 minutes, write routes also call revalidatePath
export const revalidate = 300

// Render categories on first visit instead of at build time, so the build needs no database
export async function generateStaticParams() {
  return []
}

export async function generateMetadata({
  params
}: PageProps): Promise<Metadata> {
  const { id } = await params
  const info = jsonData.categories.find((i) => i.href === id)

  if (!info) return {}

  return pageMetadata({
    title: info.title,
    description: info.description,
    path: `/catalogue/${id}`
  })
}

const Page = async ({ params }: PageProps) => {
  const { id } = await params
  const link = linksData.links.find((i) => i.href === id)
  const info = jsonData.categories.find((i) => i.href === id)

  if (!link || !info) notFound()

  const items = await getItemsByCat(id)
  const path = `/catalogue/${id}`
  const photo = `${siteUrl}/catalogue%20images/${encodeURIComponent(link.title)}.webp`

  const service = {
    '@type': 'Service',
    '@id': serviceId(id),
    name: info.service,
    description: info.intro,
    url: `${siteUrl}${path}`,
    image: photo,
    provider: { '@id': businessId },
    areaServed: { '@type': 'City', name: 'Kolkata' }
  }
  // Not marked up as products, Google only wants that on pages about one product that can be bought there
  const itemList = {
    '@type': 'ItemList',
    name: info.heading,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => {
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.title,
        url: `${siteUrl}${path}#item-${item._id}`,
        image: item.images[0].url
      }
    })
  }

  return (
    <>
      <StructuredData
        crumbs={[
          { name: 'Catalogue', path: '/catalogue' },
          { name: info.heading, path }
        ]}
        description={info.description}
        name={info.title}
        page={{
          about: service,
          ...(items.length > 0 && { mainEntity: itemList })
        }}
        path={path}
        type={items.length > 0 ? 'CollectionPage' : 'WebPage'}
      />
      <CategoryItems
        category={id}
        heading={info.heading}
        intro={info.intro}
        items={items}
        title={link.title}
      >
        <CategoryInfo category={id} empty={items.length === 0} />
      </CategoryItems>
    </>
  )
}

export default Page
