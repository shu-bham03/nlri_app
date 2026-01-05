import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@/packages/ui'
import { getNotices } from '@/lib/directus/queries'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'
import { Bell, FileText, ExternalLink, ArrowRight } from 'lucide-react'

const announcements = [
  {
    id: "NLRI-001",
    title: "NLRI Ratlam & Dr. C.V. Raman University MoU Signed",
    priority: "High",
    date_published: "2025-01-10",
    link: "https://example.com/nlri-mou-announcement"
  },
  {
    id: "NLRI-002",
    title: "Admissions Open for PGD-Rural Management 2025-26",
    priority: "High",
    date_published: "2025-01-12",
    link: "https://example.com/admissions-2025"
  },
  {
    id: "NLRI-003",
    title: "New Certificate and Diploma Programs Launched",
    priority: "Medium",
    date_published: "2025-01-15",
    link: "https://example.com/new-programs"
  },
  {
    id: "NLRI-004",
    title: "CSR & Development Projects with Grasim, BPCL & Jal Jeevan Mission",
    priority: "Medium",
    date_published: "2025-01-18",
    link: "https://example.com/csr-projects"
  },
  {
    id: "NLRI-005",
    title: "100% Placement Record Achieved for PGD-RM Students",
    priority: "High",
    date_published: "2025-01-20",
    link: "https://example.com/placements"
  },
  {
    id: "NLRI-006",
    title: "Upcoming Events: Seminars, Career Drives & Agri-Tech Expo 2025",
    priority: "Low",
    date_published: "2025-01-22",
    link: "https://example.com/upcoming-events"
  },
  {
    id: "NLRI-007",
    title: "Faculty & Student Research Published in National Journals",
    priority: "Low",
    date_published: "2025-01-25",
    link: "https://example.com/research-publications"
  },
  {
    id: "NLRI-008",
    title: "Stay Updated on NLRI Activities via Social Media",
    priority: "Low",
    date_published: "2025-01-26",
    link: "https://example.com/social-media"
  }
];


export async function NoticesSection() {
  const notices = announcements ?? await getNotices(5).catch(() => [])

  if (notices.length === 0) return null

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Notices & Announcements</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Stay updated with the latest news and announcements
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl">
          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              <CardTitle>Recent Notices</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notices.map((notice: any) => (
                  <div
                    key={notice.id}
                    className="flex items-start justify-between gap-4 rounded-lg border p-4 transition-colors hover:bg-accent"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <h3 className="font-semibold">{notice.title}</h3>
                        {notice.priority === 'high' && (
                          <Badge variant="destructive">Important</Badge>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatDate(notice.date_published, 'short')}
                      </p>
                    </div>
                    {(notice.link || notice.file) && (
                      <Link
                        href={notice.link || notice.file || '#'}
                        className="text-primary hover:underline"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link href="/notices">
                View All Notices
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}