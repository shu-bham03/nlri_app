'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
// import { useAuth } from '@/hooks/use-auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Button } from '@/packages/ui'
import { Users, FileText, BookOpen, Settings, BarChart, Calendar, Mail } from 'lucide-react'

const stats = [
  { label: 'Total Users', value: '150', icon: Users, change: '+12%' },
  { label: 'Total Courses', value: '12', icon: BookOpen, change: '+2' },
  { label: 'Published Content', value: '45', icon: FileText, change: '+8' },
  { label: 'Upcoming Events', value: '7', icon: Calendar, change: '+3' },
]

const quickActions = [
  { label: 'View Enquiries', icon: Mail, href: '/admin/enquiries' },
  { label: 'Blog Management', icon: FileText, href: '/admin/blogs' },
  { label: 'Manage Users', icon: Users, href: '#' },
  { label: 'Course Management', icon: BookOpen, href: '#' },
  { label: 'System Settings', icon: Settings, href: '#' },
  { label: 'View Analytics', icon: BarChart, href: '#' },
  { label: 'Event Management', icon: Calendar, href: '#' },
]

export default function AdminDashboard() {
  // const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  // useEffect(() => {
  //   if (!isLoading && (!isAuthenticated || user?.role !== 'admin')) {
  //     router.push('/auth/login')
  //   }
  // }, [isAuthenticated, isLoading, user, router])

  // if (isLoading) {
  //   return <div className="container mx-auto px-4 py-12">Loading...</div>
  // }

  // if (!user) return null

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Welcome back, abc</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                <p className="text-xs text-muted-foreground">{stat.change} from last month</p>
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

      {/* Recent Activity */}
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest system activities and updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">No recent activity to display</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
