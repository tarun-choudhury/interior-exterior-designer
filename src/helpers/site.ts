import type { Metadata } from 'next'

// The bare domain redirects here, so canonical links always need the www
const productionUrl = 'https://www.interior-designers.in'

// Vercel sets this at build time, in the browser too, and it's 'preview' on every other deployment
const isProduction = process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'

// An override first, then the real domain on every Vercel deployment, then local dev
const getSiteUrl = () => {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  else if (process.env.NEXT_PUBLIC_VERCEL_ENV) return productionUrl
  return 'http://localhost:3000'
}

const siteUrl = getSiteUrl().replace(/\/+$/, '')

// Search engines only get the production site, previews and local builds stay out
const indexed = isProduction

const robots: Metadata['robots'] = indexed
  ? { index: true, follow: true, 'max-image-preview': 'large' }
  : { index: false, follow: false }

const siteName = 'Interior Exterior Designer'

const homeTitle = `Interiors & Custom Furniture in Kolkata | ${siteName}`

const description =
  'Modular kitchens, wardrobes, false ceilings, painting and renovation in Kolkata, made to measure for over 18 years. Free delivery within 30 km.'

const openGraph = {
  siteName,
  locale: 'en_IN',
  type: 'website'
} as const

interface PageMetadata {
  title: string
  description: string
  path: string
}

// A page's openGraph and twitter replace the layout's whole, so each page sets them all, the generated image included
const pageMetadata = ({ title, description, path }: PageMetadata): Metadata => {
  const images = [
    {
      url: '/opengraph-image',
      width: 1200,
      height: 630,
      alt: `${title} | ${siteName}`
    }
  ]

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...openGraph,
      title: `${title} | ${siteName}`,
      description,
      url: path,
      images
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${siteName}`,
      description,
      images
    }
  }
}

export {
  description,
  homeTitle,
  indexed,
  openGraph,
  pageMetadata,
  robots,
  siteName,
  siteUrl
}
