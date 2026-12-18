import type { Metadata } from 'next'

// TODO confirm domain, taken from the business email
const siteUrl = 'https://interior-designers.in'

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

export { description, openGraph, pageMetadata, siteName, siteUrl }
