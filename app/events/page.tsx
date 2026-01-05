import { generatePageMetadata } from '@/lib/seo/meta'
import { getEvents } from '@/lib/directus/queries'
import { getAssetUrl } from '@/lib/directus/client'
import { formatDate } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle, Badge, Button } from '@/packages/ui'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, MapPin, ExternalLink } from 'lucide-react'

export const metadata = generatePageMetadata(
  'Events',
  'Explore upcoming events, workshops, and seminars at NLRI'
)

export const revalidate = 3600

export default async function EventsPage() {
  const events = await getEvents()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Events</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Join us for workshops, seminars, and academic events
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {events.map((event: any) => {
          const imageUrl = getAssetUrl(event.image)
          
          return (
            <Card key={event.id} className="overflow-hidden transition-shadow hover:shadow-lg">
              {imageUrl && (
                <div className="relative h-48 w-full">
                  <Image
                    src={imageUrl}
                    alt={event.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(event.start_date, 'short')}</span>
                  {event.end_date && (
                    <>
                      <span>-</span>
                      <span>{formatDate(event.end_date, 'short')}</span>
                    </>
                  )}
                </div>
                <CardTitle className="mt-2">{event.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {event.description}
                </p>
                {event.location && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                )}
                {event.category && (
                  <Badge variant="secondary" className="mt-2">
                    {event.category}
                  </Badge>
                )}
                {event.registration_link && (
                  <Button asChild variant="outline" className="mt-4 w-full">
                    <Link href={event.registration_link} target="_blank">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Register Now
                    </Link>
                  </Button>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {events.length === 0 && (
        <Card className="mt-12">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No upcoming events at the moment</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
