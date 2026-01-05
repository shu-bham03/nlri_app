import { Card, CardContent, CardHeader, CardTitle, Button } from '@/packages/ui'
import { getFaculty } from '@/lib/directus/queries'
import { getAssetUrl } from '@/lib/directus/client'
import Link from 'next/link'
import Image from 'next/image'
import { Mail, ArrowRight } from 'lucide-react'

export async function FacultySection() {
  const faculty = await getFaculty().catch(() => [])
  const featuredFaculty = faculty.slice(0, 4)

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Our Faculty</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Learn from distinguished educators and legal experts
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredFaculty.map((member: any) => {
            const imageUrl = getAssetUrl(member.image)
            
            return (
              <Card key={member.id} className="text-center transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mx-auto mb-4 h-32 w-32 overflow-hidden rounded-full">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={member.name}
                        width={128}
                        height={128}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-primary/10 text-4xl font-bold text-primary">
                        {member.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium text-primary">{member.designation}</p>
                  {member.department && (
                    <p className="mt-1 text-sm text-muted-foreground">{member.department}</p>
                  )}
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                    >
                      <Mail className="h-4 w-4" />
                      Contact
                    </a>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/faculty">
              View All Faculty
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
