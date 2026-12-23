import { default as data } from '@/assets/json/about-us.json'
import jsonData from '@/assets/json/categories.json'

import { description, siteName, siteUrl } from './site'

// Add the public profile links here once they exist: Google profile share link, Facebook, IndiaMart
const sameAs: string[] = []

// Add the opening hours here once the owner confirms them, one entry per set of days, for example
// { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday'], opens: '10:00', closes: '19:00' }
const openingHours: {
  '@type': 'OpeningHoursSpecification'
  dayOfWeek: string[]
  opens: string
  closes: string
}[] = []

const businessId = `${siteUrl}/#business`
const websiteId = `${siteUrl}/#website`

interface Crumb {
  name: string
  path: string
}

interface PageGraph {
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage'
  name: string
  description: string
  path: string
  // The pages above this one without the home page, the last is this page
  crumbs?: Crumb[]
  // Anything else about this page, such as mainEntity
  page?: Record<string, any>
}

const serviceId = (href: string) => {
  return `${siteUrl}/catalogue/${href}#service`
}

const business = {
  '@type': 'HomeAndConstructionBusiness',
  '@id': businessId,
  name: siteName,
  description,
  url: siteUrl,
  logo: {
    '@type': 'ImageObject',
    '@id': `${siteUrl}/#logo`,
    url: `${siteUrl}/logo.png`,
    width: 512,
    height: 512
  },
  image: [`${siteUrl}/opengraph-image`, `${siteUrl}/logo.png`],
  email: data.contact.email,
  telephone: data.contact.phones.map((phone) => phone.tel),
  // Same address as ourLocation in about-us.json
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'BG 165/1, Jorakhana, Hanapara, Krishnapur',
    addressLocality: 'Kolkata',
    addressRegion: 'West Bengal',
    postalCode: '700102',
    addressCountry: 'IN'
  },
  // The pin of the business on Google Maps, hasMap opens the same place
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 22.6007105,
    longitude: 88.4341962
  },
  hasMap: 'https://www.google.com/maps?cid=12501225778651487039',
  areaServed: { '@type': 'City', name: 'Kolkata' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Furniture and interior services',
    itemListElement: jsonData.categories.map((i) => {
      return {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': serviceId(i.href),
          name: i.service,
          url: `${siteUrl}/catalogue/${i.href}`
        }
      }
    })
  },
  ...(sameAs.length > 0 && { sameAs }),
  ...(openingHours.length > 0 && { openingHoursSpecification: openingHours })
}

const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  name: siteName,
  alternateName: 'interior-designers.in',
  url: siteUrl,
  inLanguage: 'en-IN',
  publisher: { '@id': businessId }
}

// The business, the site and this page as one linked graph
const pageGraph = ({
  type,
  name,
  description,
  path,
  crumbs = [],
  page
}: PageGraph) => {
  const url = path === '/' ? siteUrl : `${siteUrl}${path}`
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [{ name: 'Home', path: '' }, ...crumbs].map((i, index) => {
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: i.name,
        item: `${siteUrl}${i.path}`
      }
    })
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      website,
      {
        '@type': type,
        '@id': `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': websiteId },
        about: { '@id': businessId },
        ...(crumbs.length > 0 && {
          breadcrumb: { '@id': `${url}#breadcrumb` }
        }),
        ...page
      },
      ...(crumbs.length > 0 ? [breadcrumb] : [])
    ]
  }
}

export { businessId, pageGraph, serviceId }
export type { PageGraph }
