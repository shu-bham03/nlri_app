import { generatePageMetadata } from '@/lib/seo/meta'
import { getCourses } from '@/lib/directus/queries'
import { getAssetUrl } from '@/lib/directus/client'
import { Card, CardContent, CardHeader, CardTitle, Badge } from '@/packages/ui'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, Building2, GraduationCap, ArrowRight } from 'lucide-react'

// Generate URL-friendly slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const metadata = generatePageMetadata(
  'Courses & Programs',
  'Explore our comprehensive range of academic programs and courses'
)

export const revalidate = 3600

export default async function CoursesPage() {
  const courses = await getCourses()
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section with Background Image */}
      <div className="relative  h-[400px] lg:h-[300px]">
        <Image
          src="	https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh7vJnq21iVOrtWAP8g6WSw8X3qcDXtv8gBQ&s" // Replace with an actual image path
          alt="Our Programs Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50 flex items-center">
          <div className="container mx-auto px-4 text-white">
            <h1 className="text-4xl font-bold md:text-5xl lg:text-6xl">📚 Our Programs</h1>
            <p className="mt-4 text-lg md:text-xl opacity-90 max-w-2xl">
              Welcome to the Admissions Portal of CVRU Khandwa – NLRI Campus! Start your journey
              towards a meaningful career in rural management, sustainable development, and
              livelihood innovation. At NLRI, we offer a wide range of AICTE-approved postgraduate
              programs, diploma courses, and specialized certificate courses designed to meet the
              evolving needs of society and industry.
            </p>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course: any) => {
            const imageUrl = getAssetUrl(course.thumbnail || course.featured_image)
            const slug = course.slug || generateSlug(course.id) || course.title
            return (
              <Link key={course.id} href={`/courses/${slug}`} className="group">
                <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-2 hover:border-primary/50">
                  {/* Thumbnail Image */}
                  <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={course.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <GraduationCap className="h-20 w-20 text-primary/30" />
                      </div>
                    )}

                    {/* Category Badge */}
                    {course.category && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-primary text-primary-foreground shadow-lg">
                          {course.category}
                        </Badge>
                      </div>
                    )}
                  </div>

                  <CardHeader className="space-y-3">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {course.title}
                    </CardTitle>

                    {course.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {course.description}
                      </p>
                    )}
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Course Details */}
                    <div className="space-y-2">
                      {/* Course Details */}
                      {course.duration && (
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-primary" />
                          <span className="text-muted-foreground">Duration:</span>
                          <span className="font-medium">{course.duration}</span>
                        </div>
                      )}

                      {course.department && (
                        <div className="flex items-center gap-2 text-sm">
                          <Building2 className="h-4 w-4 text-primary" />
                          <span className="text-muted-foreground">Department:</span>
                          <span className="font-medium">{course.department}</span>
                        </div>
                      )}

                      {course.affiliate && (
                        <div className="flex items-center gap-2 text-sm">
                          <GraduationCap className="h-4 w-4 text-primary" />
                          <span className="text-muted-foreground">Affiliated:</span>
                          <span className="font-medium text-xs">{course.affiliate}</span>
                        </div>
                      )}

                      {course.sort !== undefined && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">Order:</span>
                          <span className="font-medium">{course.sort}</span>
                        </div>
                      )}

                      {course.date_created && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">Created:</span>
                          <span className="font-medium">
                            {new Date(course.date_created).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Key Highlights */}
                    {(() => {
                      const highlights =
                        course.keyhighlight?.map((h: any) => h.highlight) ||
                        course.key_highlights ||
                        []
                      return (
                        highlights.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {highlights.slice(0, 3).map((highlight: string, idx: number) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {highlight}
                              </Badge>
                            ))}
                          </div>
                        )
                      )
                    })()}

                    {/* View Details Button */}
                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-sm font-semibold text-primary group-hover:underline">
                        View Details
                      </span>
                      <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        {courses.length === 0 && (
          <div className="text-center py-12">
            <GraduationCap className="h-16 w-16 mx-auto text-muted-foreground/50" />
            <p className="mt-4 text-lg text-muted-foreground">
              No programs available at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
