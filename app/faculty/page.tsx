import { generatePageMetadata } from '@/lib/seo/meta'
import { getFaculty } from '@/lib/directus/queries'
import { getAssetUrl } from '@/lib/directus/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/packages/ui'
import Image from 'next/image'
import { Mail, Phone } from 'lucide-react'

export const metadata = generatePageMetadata(
  'Faculty',
  'Meet our distinguished faculty members at the National Livelihood Resources Institute'
)

export const revalidate = 3600

export default async function FacultyPage() {
  const faculty = await getFaculty()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Our Faculty</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Learn from distinguished educators and legal experts
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {faculty.map((member: any) => {
          const imageUrl = getAssetUrl(member.image)
          
          return (
            <Card key={member.id} className="overflow-hidden transition-shadow hover:shadow-lg">
              <div className="relative h-64 w-full bg-muted">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-6xl font-bold text-primary">
                    {member.name.charAt(0)}
                  </div>
                )}
              </div>
              <CardHeader>
                <CardTitle>{member.name}</CardTitle>
                <p className="text-sm font-medium text-primary">{member.designation}</p>
                {member.department && (
                  <p className="text-sm text-muted-foreground">{member.department}</p>
                )}
              </CardHeader>
              <CardContent>
                {member.bio && (
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{member.bio}</p>
                )}
                <div className="space-y-2">
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                    >
                      <Mail className="h-4 w-4" />
                      {member.email}
                    </a>
                  )}
                  {member.phone && (
                    <a
                      href={`tel:${member.phone}`}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                    >
                      <Phone className="h-4 w-4" />
                      {member.phone}
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
