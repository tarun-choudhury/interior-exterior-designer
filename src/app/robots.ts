import type { MetadataRoute } from 'next'

import { indexed, siteUrl } from '@/helpers/site'

const robots = (): MetadataRoute.Robots => {
  // Keep every crawler out of previews and local builds
  if (!indexed) return { rules: { userAgent: '*', disallow: '/' } }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // The admin pages stay out of this list so Google can read their noindex
      disallow: '/api/'
    },
    sitemap: `${siteUrl}/sitemap.xml`
  }
}

export default robots
