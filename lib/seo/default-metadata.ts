import type { Metadata } from 'next'
import { env } from '@/lib/env'

export const defaultMetadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: {
    default: env.NEXT_PUBLIC_SITE_NAME,
    template: `%s | ${env.NEXT_PUBLIC_SITE_NAME}`,
  },
  description: 'Premier institution for legal education and research',
  keywords: [
    'law',
    'legal education',
    'law school',
    'legal research',
    'NLRI',
    'National Livelihood Resources Institute',
  ],
  authors: [{ name: env.NEXT_PUBLIC_SITE_NAME }],
  creator: env.NEXT_PUBLIC_SITE_NAME,
  publisher: env.NEXT_PUBLIC_SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: env.NEXT_PUBLIC_SITE_URL,
    siteName: env.NEXT_PUBLIC_SITE_NAME,
    title: env.NEXT_PUBLIC_SITE_NAME,
    description: 'Premier institution for legal education and research',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: env.NEXT_PUBLIC_SITE_NAME,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: env.NEXT_PUBLIC_SITE_NAME,
    description: 'Premier institution for legal education and research',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}
