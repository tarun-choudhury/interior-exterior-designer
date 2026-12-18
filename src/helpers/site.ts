import type { Metadata } from 'next'

// The real domain once it's connected, then Vercel's production URL (also in the browser), then this deployment's URL (server only), then local dev
const getSiteUrl = () => {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  else if (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`
  else if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return 'http://localhost:3000'
}

const siteUrl = getSiteUrl().replace(/\/+$/, '')

// Search engines only index the site once NEXT_PUBLIC_SITE_URL points at the real domain
const indexed = Boolean(process.env.NEXT_PUBLIC_SITE_URL)

const robots: Metadata['robots'] = indexed
  ? undefined
  : { index: false, follow: false }

const siteName = 'Interior Exterior Designer'

const description =
  'Custom furniture, interiors, painting, false ceilings and renovation in Kolkata. Over 18 years of experience and free delivery within 30 km.'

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
  indexed,
  openGraph,
  pageMetadata,
  robots,
  siteName,
  siteUrl
}
