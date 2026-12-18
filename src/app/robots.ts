import type { MetadataRoute } from 'next'

import { indexed, siteUrl } from '@/helpers/site'

const robots = (): MetadataRoute.Robots => {
  // Keep every crawler out until the real domain is connected
  if (!indexed) return { rules: { userAgent: '*', disallow: '/' } }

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
