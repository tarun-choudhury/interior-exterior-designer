import type { MetadataRoute } from 'next'

import jsonData from '@/assets/json/categories.json'
import linksData from '@/assets/json/links.json'
import getItemsByCat, { type CatalogueItem } from '@/helpers/get-items'
import { siteUrl } from '@/helpers/site'

export const revalidate = 3600

// Items saved before updatedAt existed still have their creation time in the id
const getChanged = (item: CatalogueItem) => {
  if (item.updatedAt) return new Date(item.updatedAt)
  return new Date(parseInt(item._id.slice(0, 8), 16) * 1000)
}

const getItems = async (category: string) => {
  try {
    return await getItemsByCat(category)
  } catch (error: any) {
    // A build without the database still gets a sitemap, only without the item photos
    console.log(`Sitemap has no items for ${category}: ${error.message}`)
    return []
  }
}

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const links = linksData.links

  // No lastModified here, nothing records when these pages change
  const pages = ['', '/catalogue', '/know-about-us', '/contact-us'].map(
    (path) => {
      return { url: `${siteUrl}${path}` }
    }
  )

  const categories = await Promise.all(
    links.map(async (i) => {
      const items = await getItems(i.href)
      // The copy date in categories.json, or the newest item when that's later
      const dates = [new Date(jsonData.updated), ...items.map(getChanged)]

      return {
        url: `${siteUrl}/catalogue/${i.href}`,
        lastModified: new Date(Math.max(...dates.map((date) => +date))),
        images: [
          `${siteUrl}/catalogue%20images/${encodeURIComponent(i.title)}.webp`,
          ...items.flatMap((item) => item.images.map((image) => image.url))
        ]
      }
    })
  )

  return [...pages, ...categories]
}

export default sitemap
