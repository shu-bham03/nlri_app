import { notFound } from 'next/navigation'
import { getCourseBySlug, getCurriculumByProgram, getProgramBySlug } from '@/lib/directus/queries'
import { getAssetUrl } from '@/lib/directus/client'
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@/packages/ui'
import Image from 'next/image'
import Link from 'next/link'
import {
  Clock,
  Building2,
  GraduationCap,
  Download,
  CheckCircle2,
  FileText,
  MapPin,
  DollarSign,
  BookOpen,
  ArrowLeft,
  Mail
} from 'lucide-react'

export const revalidate = 3600

interface CoursePageProps {
  params: {
    slug: string
  }
}

export default async function CoursePage({ params }: CoursePageProps) {
  // Await params in Next.js 15+
  const { slug } = await params
  console.log('slug', slug)
  
  const course = await getProgramBySlug(slug)
  console.log('course', course)

  if (!course) {
    notFound()
  }

  // Generate slug for use in links
  const courseSlug = course.slug || course.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || course.id
  
  // Extract data from nested Directus objects
  const highlights = course.keyhighlight?.map((h: any) => h.highlight) || course.key_highlights || []
  const facilities = course.facilitties?.map((f: any) => f.facility) || course.facilities || []

  const curriculum = await getCurriculumByProgram(slug)
  const imageUrl = getAssetUrl(course.thumbnail || (course as any).featured_image)
  const brochureUrl = course.brochure ? getAssetUrl(course.brochure) : null

  return (
    <div className="min-h-screen bg-background">
      {/* Back Navigation */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-4">
          <Link 
            href="/courses"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Programs
          </Link>
        </div>
      </div>

      {/* Hero Section with Image */}
      <div className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container mx-auto px-4 py-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            {/* Course Info */}
            <div className="space-y-6">
              {course.category && (
                <Badge className="bg-primary text-primary-foreground">
                  {course.category}
                </Badge>
              )}
              
              <h1 className="text-4xl font-bold md:text-5xl lg:text-6xl">
                {course.title}
              </h1>
              
              {course.description && (
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {course.description}
                </p>
              )}

              {/* Quick Info */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                {course.duration && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Duration</p>
                      <p className="font-semibold">{typeof course.duration === 'number' ? `${course.duration} months` : course.duration}</p>
                    </div>
                  </div>
                )}
                
                {course.department && (
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Department</p>
                      <p className="font-semibold text-sm">{course.department}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-4">
                <Link href={`/enquiry?program=${courseSlug}`}>
                  <Button size="lg" className="gap-2">
                    <Mail className="h-4 w-4" />
                    Apply Now
                  </Button>
                </Link>
                
                <Link href={`/enquiry?program=${courseSlug}&type=enquiry`}>
                  <Button size="lg" variant="outline" className="gap-2">
                    <FileText className="h-4 w-4" />
                    Enquire Now
                  </Button>
                </Link>

                {brochureUrl && (
                  <a href={brochureUrl} download target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="outline" className="gap-2">
                      <Download className="h-4 w-4" />
                      Download Brochure
                    </Button>
                  </a>
                )}
              </div>
            </div>

            {/* Course Image */}
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={course.title}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                  <GraduationCap className="h-32 w-32 text-primary/40" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Program */}
            {course.content && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <BookOpen className="h-6 w-6 text-primary" />
                    About the Program
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div 
                    className="prose prose-slate max-w-none"
                    dangerouslySetInnerHTML={{ __html: course.content }}
                  />
                </CardContent>
              </Card>
            )}

            {/* Key Highlights */}
            {highlights.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                    Key Highlights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {highlights.map((highlight: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

            {/* Facilities */}
            {facilities.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <MapPin className="h-6 w-6 text-primary" />
                    Facilities
                  </CardTitle>
                </CardHeader>
                  <CardContent>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {facilities.map((facility: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                          <span>{facility}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

            {/* Curriculum */}
            {curriculum && curriculum.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <BookOpen className="h-6 w-6 text-primary" />
                    Curriculum Structure
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {curriculum.map((sem) => (
                    <div key={sem.id} className="border rounded-lg p-4">
                      <h3 className="font-semibold text-lg mb-2">
                        {sem.semester_name || `Semester ${sem.semester}`}
                      </h3>
                      {sem.description && (
                        <p className="text-sm text-muted-foreground mb-3">{sem.description}</p>
                      )}
                      {sem.subjects && sem.subjects.length > 0 && (
                        <div className="space-y-2">
                          {sem.subjects.map((subject, idx) => (
                            <div key={idx} className="flex justify-between items-center text-sm border-l-2 border-primary pl-3 py-1">
                              <span>{subject.subject_name}</span>
                              {subject.credits && (
                                <span className="text-muted-foreground">{subject.credits} Credits</span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Program Details Card */}
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Program Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {course.duration && (
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Duration</p>
                      <p className="text-sm text-muted-foreground">{typeof course.duration === 'number' ? `${course.duration} months` : course.duration}</p>
                    </div>
                  </div>
                )}

                {course.fee && (
                  <div className="flex items-start gap-3">
                    <DollarSign className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Fee Structure</p>
                      <p className="text-sm text-muted-foreground">{typeof course.fee === 'number' ? `₹${course.fee.toLocaleString('en-IN')}` : course.fee}</p>
                    </div>
                  </div>
                )}

                {course.eligibility && (
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Eligibility</p>
                      <p className="text-sm text-muted-foreground">{course.eligibility}</p>
                    </div>
                  </div>
                )}

                {course.affiliate && (
                  <div className="flex items-start gap-3">
                    <GraduationCap className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Affiliation</p>
                      <p className="text-sm text-muted-foreground">{course.affiliate}</p>
                    </div>
                  </div>
                )}

                <div className="pt-4 space-y-2">
                  <Link href={`/enquiry?program=${courseSlug}`} className="block">
                    <Button className="w-full" size="lg">
                      <Mail className="h-4 w-4 mr-2" />
                      Apply Now
                    </Button>
                  </Link>
                  
                  {brochureUrl && (
                    <a href={brochureUrl} download target="_blank" rel="noopener noreferrer" className="block">
                      <Button variant="outline" className="w-full" size="lg">
                        <Download className="h-4 w-4 mr-2" />
                        Download Brochure
                      </Button>
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Keywords/Tags */}
            {course.keywords && course.keywords.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Related Topics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {course.keywords.map((keyword, idx) => (
                      <Badge key={idx} variant="secondary">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
