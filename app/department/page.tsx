import { getDepartments } from '@/lib/directus/queries'
import { getAssetUrl } from '@/lib/directus/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/packages/ui'
import Image from 'next/image'
import Link from 'next/link'
import HtmlRenderer from '@/components/HtmlRenderer'
import AnimatedGradientText from '@/components/AnimatedGradiantText'

export const revalidate = 3600

export default async function DepartmentPage() {
  const departments = await getDepartments()
  console.log('departments', departments)

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <div className="relative  h-[400px] lg:h-[300px]">
        <Image
          src="	https://img.freepik.com/premium-photo/top-view-mod…bletop_67155-36551.jpg?semt=ais_hybrid&w=740&q=80" // Replace with an actual image path
          alt="Our Programs Background"
          fill
          className="object-cover"
          priority
        />
        <div className=" text-white">
          <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="text-4xl font-bold md:text-5xl opacity-90 lg:text-6xl">
              🏬 Our Departments
            </h1>
            <p className="mt-8 text-xl md:text-xl opacity-90 max-w-3xl mx-auto">
              <AnimatedGradientText
                speed={200}
                loop={true}
                gradient="linear-gradient(to right, #ffffff, #ffffff)"
                fontSize="1.5rem"
              >
                Explore the various departments that form the backbone of our institution. Each
                department is dedicated to excellence in education, research, and innovation.
              </AnimatedGradientText>
            </p>
          </div>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {departments.map((department: any) => {
            const imageUrl = getAssetUrl(department.image)
            return (
              <Card
                key={department.id}
                className="h-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-2 hover:border-primary/50"
              >
                {/* Thumbnail Image */}
                <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={department.name}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="text-primary/30 text-2xl">No Image</span>
                    </div>
                  )}
                </div>

                <CardHeader className="space-y-3">
                  <CardTitle className="text-xl hover:text-primary transition-colors">
                    {department.name}
                  </CardTitle>

                  {department.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {department.description}
                    </p>
                  )}
                </CardHeader>

                <CardContent>
                  {department.content && <HtmlRenderer html={department.content} />}

                  <div className="pt-4">
                    <Link
                      href={`/department/${department.id}`}
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      Learn More
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {departments.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">No departments available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  )
}
