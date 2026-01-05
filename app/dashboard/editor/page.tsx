'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/use-auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Button } from '@/packages/ui'
import { FileText, BookOpen, Calendar, Image as ImageIcon, Edit, Mail } from 'lucide-react'

const stats = [
  { label: 'Draft Articles', value: '5', icon: FileText },
  { label: 'Published Content', value: '23', icon: Edit },
  { label: 'Scheduled Posts', value: '3', icon: Calendar },
]

const quickActions = [
  { label: 'Blog Management', icon: FileText, href: '/admin/blogs' },
  { label: 'View Enquiries', icon: Mail, href: '/admin/enquiries' },
  { label: 'Create New Post', icon: Edit, href: '#' },
  { label: 'Manage Content', icon: FileText, href: '#' },
  { label: 'Upload Images', icon: ImageIcon, href: '#' },
  { label: 'Course Content', icon: BookOpen, href: '#' },
  { label: 'Event Management', icon: Calendar, href: '#' },
]

export default function EditorDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || (user?.role !== 'editor' && user?.role !== 'admin'))) {
      router.push('/auth/login')
    }
  }, [isAuthenticated, isLoading, user, router])

  if (isLoading) {
    return <div className="container mx-auto px-4 py-12">Loading...</div>
  }

  if (!user) return null

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Editor Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Welcome back, {user.name}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription>{stat.label}</CardDescription>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold">Quick Actions</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Button
                key={action.label}
                variant="outline"
                className="h-auto flex-col gap-2 p-6"
                asChild
              >
                <a href={action.href}>
                  <Icon className="h-8 w-8" />
                  <span>{action.label}</span>
                </a>
              </Button>
            )
          })}
        </div>
      </div>

      {/* Recent Edits */}
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Recent Edits</CardTitle>
            <CardDescription>Your latest content changes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">No recent edits to display</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
