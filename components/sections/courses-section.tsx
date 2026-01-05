import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/packages/ui'
import { getCourses } from '@/lib/directus/queries'
import { getAssetUrl } from '@/lib/directus/client'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock, BookOpen } from 'lucide-react'

export async function CoursesSection() {
  const courses = await getCourses().catch(() => [])
  const featuredCourses = courses.slice(0, 3)

  return (
    <section className="py-20 bg-muted/50"
      style={{backgroundImage: "url('https://slidemodel.com/wp-content/uploads/7243-01-low-poly-background-16x9-1-558x314.jpg')", backgroundSize: 'cover', backgroundPosition: 'center'}}
    >
      <div className="container mx-auto px-4"
      >
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Our Courses</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore our comprehensive range of legal education programs
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 bg-center bg-cover bg-no-repeat">
          {featuredCourses.map((course: any) => {
            const imageUrl = getAssetUrl(course.thumbnail)
            
            return (
              <Card key={course.id} className="overflow-hidden transition-shadow hover:shadow-lg">
                {imageUrl && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={imageUrl}
                      alt={course.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{course.title}</CardTitle>
                  {course.category && (
                    <CardDescription className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      {course.category}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {course.description}
                  </p>
                  {course.duration && (
                    <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                  )}
                  <Button asChild variant="outline" className="mt-4 w-full">
                    <Link href={`/courses/${course.slug}`}>
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/courses">View All Courses</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
