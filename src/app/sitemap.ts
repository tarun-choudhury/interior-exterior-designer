import type { MetadataRoute } from 'next'

import jsonData from '@/assets/json/links.json'
import { siteUrl } from '@/helpers/site'

const sitemap = (): MetadataRoute.Sitemap => {
  const links = jsonData.links

  const pages = [
    { path: '', priority: 1 },
    { path: '/catalogue', priority: 0.9 },
    { path: '/know-about-us', priority: 0.7 },
    { path: '/contact-us', priority: 0.7 }
  ].map((page) => {
    return {
      url: `${siteUrl}${page.path}`,
      changeFrequency: 'monthly' as const,
      priority: page.priority
    }
  })

  const categories = links.map((i) => {
    return {
      url: `${siteUrl}/catalogue/${i.href}`,
      changeFrequency: 'weekly' as const,
      priority: 0.8
    }
  })

  return [...pages, ...categories]
}

export default sitemap
