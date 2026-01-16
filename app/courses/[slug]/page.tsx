import { notFound } from 'next/navigation'
import { getProgramBySlug } from '@/lib/directus/queries'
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
  ArrowLeft,
  Mail,
} from 'lucide-react'
import HtmlRenderer from '@/components/HtmlRenderer'

export const revalidate = 3600

interface CoursePageProps {
  params: {
    slug: string
  }
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params

  const course = await getProgramBySlug(slug)
  if (!course) {
    notFound()
  }

  const courseSlug =
    course.slug ||
    course.title
      ?.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') ||
    course.id

  const imageUrl =
    '	https://img.freepik.com/free-psd/e-learning-banner…late_23-2149113644.jpg?semt=ais_hybrid&w=740&q=80' //getAssetUrl(course.thumbnail || (course as any).featured_image)
  const brochureUrl = course.brochure ? getAssetUrl(course.brochure) : null

  return (
    <div className="min-h-screen bg-background text-foreground">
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
      {/* Title Section */}
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-5xl font-extrabold md:text-6xl lg:text-7xl text-primary">
          {course.title}
        </h1>
      </div>

      {/* Banner Image */}
      {imageUrl && (
        <div className="relative container mx-auto px-4 py-8 h-[400px] lg:h-[500px]">
          <Image
            src={imageUrl}
            alt={course.title}
            fill
            className="object-cover border border-border rounded-lg rounded-br-[10%] rounded-tl-[10%]"
            priority
          />
        </div>
      )}

      {/* Description Section */}
      <div className="container mx-auto px-4 py-8">
        {course.description && <p className="text-xl  leading-relaxed">{course.description}</p>}
      </div>

      {/* Action Buttons */}
      <div className="container mx-auto px-4 py-8 flex flex-wrap gap-4 justify-center">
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

      {/* Eligibility Criteria */}
      {course.content && (
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-3xl font-bold mb-4 p-2 bg-primary text-white">About Program</h2>
          <HtmlRenderer html={course.content} />
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 grid gap-8 lg:grid-cols-4">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Program Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">Program Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {course.duration && (
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-lg font-medium">Duration</p>
                    <p className="text-lg text-muted-foreground">
                      {typeof course.duration === 'number'
                        ? `${course.duration} months`
                        : course.duration}
                    </p>
                  </div>
                </div>
              )}
              {course.fee && (
                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-lg font-medium">Fee Structure</p>
                    <p className="text-lg text-muted-foreground">
                      {typeof course.fee === 'number'
                        ? `₹${course.fee.toLocaleString('en-IN')}`
                        : course.fee}
                    </p>
                  </div>
                </div>
              )}
              {course.affiliate && (
                <div className="flex items-start gap-3">
                  <GraduationCap className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-lg font-medium">Affiliation</p>
                    <p className="text-lg text-muted-foreground">{course.affiliate}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        {/* Related Topics */}
        {course.keywords && course.keywords.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">Related Topics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {course.keywords.map((keyword, idx) => (
                  <Badge
                    key={idx}
                    variant="secondary"
                    className="hover:text-primary text-1xl transition-colors"
                  >
                    {keyword}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Program Highlights */}
          {course.keyhighlight && course.keyhighlight.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl">Program Highlights</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  {course.keyhighlight.map((highlight, idx) => (
                    <span key={idx} className="text-muted-foreground">
                      {(highlight as any).keyhighlight
                        .split('\n')
                        .map((line: string, lineIdx: number) => (
                          <li
                            className="hover:text-primary transition-colors text-2xl"
                            key={lineIdx}
                          >
                            {line}
                          </li>
                        ))}
                    </span>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Navigation Links */}
      <div className="container mx-auto px-4 py-8 flex flex-wrap gap-4 justify-center">
        <Link href="/courses">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Courses
          </Button>
        </Link>
        <Link href={`/enquiry?program=${courseSlug}`}>
          <Button className="gap-2">
            <Mail className="h-4 w-4" />
            Apply Now
          </Button>
        </Link>
        <Link href={`/enquiry?program=${courseSlug}&type=enquiry`}>
          <Button variant="outline" className="gap-2">
            <FileText className="h-4 w-4" />
            Enquire Now
          </Button>
        </Link>
      </div>
    </div>
  )
}
