import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import jsonData from '@/assets/json/links.json'
import CategoryItems from '@/components/catalogue/category-items'
import getItemsByCat from '@/helpers/get-items'
import { pageMetadata } from '@/helpers/site'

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
  const links = jsonData.links
  const { id } = await params
  const link = links.find((i) => i.href === id)

  if (!link) return {}

  const description = `${link.title} designs and past works by Interior Exterior Designer in Kolkata. Browse the photos and order any design online.`

  return pageMetadata({
    title: `${link.title} Designs`,
    description,
    path: `/catalogue/${id}`
  })
}

const Page = async ({ params }: PageProps) => {
  const links = jsonData.links
  const { id } = await params
  const link = links.find((i) => i.href === id)

  if (!link) notFound()

  const items = await getItemsByCat(id)

  return <CategoryItems category={id} items={items} title={link.title} />
}

export default Page
