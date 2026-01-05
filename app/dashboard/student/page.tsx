'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
// import { useAuth } from '@/hooks/use-auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Button, Badge } from '@/packages/ui'
import { BookOpen, Calendar, FileText, Award, Clock } from 'lucide-react'

const enrolledCourses = [
  { id: 1, name: 'Constitutional Law', progress: 75, status: 'In Progress' },
  { id: 2, name: 'Criminal Law', progress: 60, status: 'In Progress' },
  { id: 3, name: 'Contract Law', progress: 100, status: 'Completed' },
]

const upcomingClasses = [
  { id: 1, subject: 'Constitutional Law', time: 'Today, 10:00 AM', room: 'Room 301' },
  { id: 2, subject: 'Criminal Law', time: 'Today, 2:00 PM', room: 'Room 205' },
  { id: 3, subject: 'Legal Research', time: 'Tomorrow, 11:00 AM', room: 'Library' },
]

const recentAnnouncements = [
  { id: 1, title: 'Mid-term Examination Schedule', date: '2 days ago' },
  { id: 2, title: 'Guest Lecture on International Livelihood Resources', date: '5 days ago' },
]

export default function StudentDashboard() {
  // const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  // useEffect(() => {
  //   if (!isLoading && !isAuthenticated) {
  //     router.push('/auth/login')
  //   }
  // }, [isAuthenticated, isLoading, router])

  // if (isLoading) {
  //   return <div className="container mx-auto px-4 py-12">Loading...</div>
  // }

  // if (!user) return null

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Student Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Welcome back, {'std'}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Enrolled Courses */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Enrolled Courses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {enrolledCourses.map((course) => (
                  <div key={course.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{course.name}</span>
                      <Badge variant={course.status === 'Completed' ? 'default' : 'secondary'}>
                        {course.status}
                      </Badge>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{course.progress}% Complete</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Classes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Upcoming Classes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingClasses.map((classItem) => (
                  <div key={classItem.id} className="flex items-start gap-4 rounded-lg border p-4">
                    <Clock className="h-5 w-5 text-primary" />
                    <div className="flex-1">
                      <h4 className="font-semibold">{classItem.subject}</h4>
                      <p className="text-sm text-muted-foreground">{classItem.time}</p>
                      <p className="text-sm text-muted-foreground">{classItem.room}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Academic Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total Courses</span>
                <span className="font-semibold">{enrolledCourses.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Completed</span>
                <span className="font-semibold">
                  {enrolledCourses.filter((c) => c.status === 'Completed').length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Average Progress</span>
                <span className="font-semibold">78%</span>
              </div>
            </CardContent>
          </Card>

          {/* Recent Announcements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Announcements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentAnnouncements.map((announcement) => (
                  <div key={announcement.id} className="border-b pb-3 last:border-0 last:pb-0">
                    <h4 className="text-sm font-medium">{announcement.title}</h4>
                    <p className="text-xs text-muted-foreground">{announcement.date}</p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="mt-4 w-full" size="sm">
                View All
              </Button>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">No achievements yet</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
function useAuth(): { user: any; isAuthenticated: any; isLoading: any } {
  throw new Error('Function not implemented.')
}

