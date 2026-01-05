import { generatePageMetadata } from '@/lib/seo/meta'
import { getNotices } from '@/lib/directus/queries'
import { formatDate } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle, Badge } from '@/packages/ui'
import { FileText, ExternalLink, Download } from 'lucide-react'
import Link from 'next/link'

export const metadata = generatePageMetadata(
  'Notices',
  'Stay updated with the latest notices and announcements from NLRI'
)

export const revalidate = 600 // Revalidate every 10 minutes

export default async function NoticesPage() {
  const notices = await getNotices(50)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Notices & Announcements</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Stay informed with our latest updates and announcements
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-4xl space-y-4">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {notices.map((notice: any) => (
          <Card key={notice.id} className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">{notice.title}</CardTitle>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Published on {formatDate(notice.date_published)}
                  </p>
                </div>
                {notice.priority === 'high' && (
                  <Badge variant="destructive">Important</Badge>
                )}
                {notice.category && (
                  <Badge variant="secondary">{notice.category}</Badge>
                )}
              </div>
            </CardHeader>
            {notice.content && (
              <CardContent>
                <p className="text-muted-foreground">{notice.content}</p>
                <div className="mt-4 flex gap-4">
                  {notice.link && (
                    <Link
                      href={notice.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                    >
                      <ExternalLink className="h-4 w-4" />
                      View Details
                    </Link>
                  )}
                  {notice.file && (
                    <Link
                      href={notice.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                    >
                      <Download className="h-4 w-4" />
                      Download File
                    </Link>
                  )}
                </div>
              </CardContent>
            )}
          </Card>
        ))}

        {notices.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No notices available at the moment</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
