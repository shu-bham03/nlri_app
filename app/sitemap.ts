import { MetadataRoute } from 'next'
import { env } from '@/lib/env'
import { getPages, getCourses, getEvents } from '@/lib/directus/queries'

export const revalidate = 3600 // Revalidate every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = env.NEXT_PUBLIC_SITE_URL

  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/courses`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/faculty`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/events`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/notices`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]

  try {
    // Dynamic routes from Directus
    const [pages, courses, events] = await Promise.all([
      getPages().catch(() => []),
      getCourses().catch(() => []),
      getEvents().catch(() => []),
    ])


    const pageRoutes: MetadataRoute.Sitemap = pages.map((page: any) => ({
      url: `${baseUrl}/${page.slug}`,
      lastModified: new Date(page.date_updated),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))

    const courseRoutes: MetadataRoute.Sitemap = courses.map((course: any) => ({
      url: `${baseUrl}/courses/${course.slug}`,
      lastModified: new Date(course.date_created),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))

    const eventRoutes: MetadataRoute.Sitemap = events.map((event: any) => ({
      url: `${baseUrl}/events/${event.id}`,
      lastModified: new Date(event.start_date),
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    }))

    return [...staticRoutes, ...pageRoutes, ...courseRoutes, ...eventRoutes]
  } catch (error) {
    console.error('Error generating sitemap:', error)
    return staticRoutes
  }
}
