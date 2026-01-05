import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@/packages/ui'
import { getUpcomingEvents } from '@/lib/directus/queries'
import { getAssetUrl } from '@/lib/directus/client'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, MapPin, ArrowRight } from 'lucide-react'

export async function EventsSection() {
  const events = await getUpcomingEvents(3).catch(() => [])

  if (events.length === 0) return null

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Upcoming Events</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join us for workshops, seminars, and academic events
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">
                      {formatDate(event.start_date, 'short')}
                    </span>
                  </div>
                  <CardTitle className="line-clamp-2">{event.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">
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
                      <Link href={event.registration_link}>Register Now</Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/events">
              View All Events
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
