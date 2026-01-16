'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
// import { useAuth } from '@/hooks/use-auth'
import { Card, CardContent, CardHeader, CardTitle, Badge } from '@/packages/ui'
import { Mail, Phone, Calendar, User, FileText, Loader2 } from 'lucide-react'
import type { Enquiry } from '@/lib/directus/client'

export default function EnquiriesPage() {
  // const { user, isAuthenticated, isLoading: authLoading } = useAuth()
  const router = useRouter()
  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // useEffect(() => {
  //   if (!authLoading && (!isAuthenticated || (user?.role !== 'admin' && user?.role !== 'editor'))) {
  //     router.push('/auth/login')
  //   }
  // }, [isAuthenticated, authLoading, user, router])

  // useEffect(() => {
  //   if (user && (user.role === 'admin' || user.role === 'editor')) {
  //     fetchEnquiries()
  //   }
  // }, [user])

  useEffect(() => {
    fetchEnquiries()
  }, [])

  const fetchEnquiries = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/enquiries')
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to load enquiries')
      }

      setEnquiries(result.data as Enquiry[])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load enquiries')
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'resolved':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'closed':
        return 'bg-gray-100 text-gray-800 border-gray-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  if (loading) { // authLoading ||
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    )
  }

  // if (!user) return null

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-red-800">
          <p className="font-semibold">Error loading enquiries</p>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Enquiries Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Manage and respond to student enquiries
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Enquiries</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{enquiries.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Enquiries</CardTitle>
            <Badge className="bg-blue-500">New</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {enquiries.filter(e => e.status === 'new').length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <Badge className="bg-green-500">Done</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {enquiries.filter(e => e.status === 'resolved').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {enquiries.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <Mail className="mx-auto h-12 w-12 opacity-50 mb-4" />
              <p>No enquiries yet</p>
            </CardContent>
          </Card>
        ) : (
          enquiries.map((enquiry) => (
            <Card key={enquiry.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-xl">{enquiry.subject || 'General Enquiry'}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {enquiry.name}
                      </div>
                      {enquiry.date_created && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(enquiry.date_created).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>
                  <Badge className={getStatusColor(enquiry.status)}>
                    {enquiry.status || 'new'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {enquiry.message}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-2 border-t">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-primary" />
                    <a href={`mailto:${enquiry.email}`} className="hover:underline">
                      {enquiry.email}
                    </a>
                  </div>

                  {enquiry.phone && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-primary" />
                      <a href={`tel:${enquiry.phone}`} className="hover:underline">
                        {enquiry.phone}
                      </a>
                    </div>
                  )}

                  {enquiry.program_interest && (
                    <div className="flex items-center gap-2 text-sm">
                      <FileText className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">
                        Interested in: <span className="font-medium">{enquiry.program_interest}</span>
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
