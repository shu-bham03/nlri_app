import type { Metadata } from 'next'
import { env } from '@/lib/env'
import { absoluteUrl } from '@/lib/utils'

export interface SEOProps {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article' | 'profile'
  publishedTime?: string
  modifiedTime?: string
  author?: string
  noIndex?: boolean
  canonical?: string
}

export function generateSEO({
  title,
  description,
  keywords = [],
  image,
  url,
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
  noIndex = false,
  canonical,
}: SEOProps = {}): Metadata {
  const siteName = env.NEXT_PUBLIC_SITE_NAME
  const siteUrl = env.NEXT_PUBLIC_SITE_URL

  const fullTitle = title ? `${title} | ${siteName}` : siteName
  const defaultDescription =
    'National Livelihood Resources Institute - Premier institution for legal education and research'
  const metaDescription = description || defaultDescription
  const imageUrl = image || `${siteUrl}/og-image.jpg`
  const pageUrl = url ? absoluteUrl(url) : siteUrl
  const canonicalUrl = canonical ? absoluteUrl(canonical) : pageUrl

  const metadata: Metadata = {
    title: fullTitle,
    description: metaDescription,
    keywords: keywords.length > 0 ? keywords.join(', ') : undefined,
    authors: author ? [{ name: author }] : undefined,
    
    openGraph: {
      type,
      title: fullTitle,
      description: metaDescription,
      url: pageUrl,
      siteName,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      ...(type === 'article' && publishedTime
        ? {
            publishedTime,
            modifiedTime,
          }
        : {}),
    },

    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: metaDescription,
      images: [imageUrl],
    },

    alternates: {
      canonical: canonicalUrl,
    },

    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  }

  return metadata
}

export function generatePageMetadata(
  title: string,
  description: string,
  options?: Partial<SEOProps>
): Metadata {
  return generateSEO({
    title,
    description,
    ...options,
  })
}
