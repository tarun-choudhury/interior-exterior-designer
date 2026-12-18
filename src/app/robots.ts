import type { MetadataRoute } from 'next'

import { siteUrl } from '@/helpers/site'

const robots = (): MetadataRoute.Robots => {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/login',
        '/create-items',
        '/delete-items',
        '/edit-item',
        '/api'
      ]
    },
    sitemap: `${siteUrl}/sitemap.xml`
  }
}

export default robots
