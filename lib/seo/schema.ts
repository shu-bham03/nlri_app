import { env } from '@/lib/env'

export interface BreadcrumbItem {
  name: string
  url: string
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${env.NEXT_PUBLIC_SITE_URL}${item.url}`,
    })),
  }
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: env.NEXT_PUBLIC_SITE_NAME,
    url: env.NEXT_PUBLIC_SITE_URL,
    logo: `${env.NEXT_PUBLIC_SITE_URL}/logo.png`,
    description: 'Premier institution for legal education and research',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Location',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'General Inquiries',
      email: 'info@nlri.edu',
    },
  }
}

export interface CourseSchemaProps {
  name: string
  description: string
  provider: string
  url: string
  duration?: string
  courseMode?: string
}

export function generateCourseSchema({
  name,
  description,
  provider,
  url,
  duration,
  courseMode = 'full-time',
}: CourseSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name,
    description,
    provider: {
      '@type': 'Organization',
      name: provider,
      url: env.NEXT_PUBLIC_SITE_URL,
    },
    url,
    ...(duration ? { timeRequired: duration } : {}),
    courseMode,
  }
}

export interface EventSchemaProps {
  name: string
  description: string
  startDate: string
  endDate?: string
  location?: string
  url: string
  image?: string
}

export function generateEventSchema({
  name,
  description,
  startDate,
  endDate,
  location,
  url,
  image,
}: EventSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name,
    description,
    startDate,
    ...(endDate ? { endDate } : {}),
    ...(location
      ? {
          location: {
            '@type': 'Place',
            name: location,
          },
        }
      : {}),
    url,
    ...(image ? { image } : {}),
    organizer: {
      '@type': 'Organization',
      name: env.NEXT_PUBLIC_SITE_NAME,
      url: env.NEXT_PUBLIC_SITE_URL,
    },
  }
}

export interface PersonSchemaProps {
  name: string
  jobTitle: string
  email?: string
  telephone?: string
  image?: string
  url?: string
}

export function generatePersonSchema({
  name,
  jobTitle,
  email,
  telephone,
  image,
  url,
}: PersonSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle,
    ...(email ? { email } : {}),
    ...(telephone ? { telephone } : {}),
    ...(image ? { image } : {}),
    ...(url ? { url } : {}),
    worksFor: {
      '@type': 'Organization',
      name: env.NEXT_PUBLIC_SITE_NAME,
    },
  }
}

export interface ArticleSchemaProps {
  headline: string
  description: string
  image: string
  datePublished: string
  dateModified?: string
  author: string
  url: string
}

export function generateArticleSchema({
  headline,
  description,
  image,
  datePublished,
  dateModified,
  author,
  url,
}: ArticleSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    image,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Person',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      name: env.NEXT_PUBLIC_SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${env.NEXT_PUBLIC_SITE_URL}/logo.png`,
      },
    },
    url,
  }
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: env.NEXT_PUBLIC_SITE_NAME,
    url: env.NEXT_PUBLIC_SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${env.NEXT_PUBLIC_SITE_URL}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}
