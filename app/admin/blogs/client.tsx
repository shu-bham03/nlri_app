'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/use-auth'
import { formatDate } from '@/lib/utils'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Badge,
  Button,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Input,
  Label,
  Textarea,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/packages/ui'
import { Plus, Calendar, Trash2, Loader2, Eye } from 'lucide-react'
import Link from 'next/link'

interface Blog {
  id: string
  title: string
  description?: string
  content?: string
  thumbnail?: string
  keywords?: string[]
  status: 'published' | 'draft'
  date_created?: string
}

interface AdminBlogsClientProps {
  initialBlogs: Blog[]
}

export default function AdminBlogsClient({ initialBlogs }: AdminBlogsClientProps) {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth()
  const router = useRouter()
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs)
  const [loading, setLoading] = useState(false)
  const [creating, setCreating] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    keywords: '',
    status: 'draft' as 'published' | 'draft',
  })

  // Note: Authentication is handled server-side for data fetching
  // Client-side auth is only used for CRUD operations

  const fetchBlogs = useCallback(async () => {
    try {
      setLoading(true)
      console.log('Refetching blogs from /api/admin/blogs...')
      const response = await fetch('/api/admin/blogs')
      const result = await response.json()
      console.log('Blogs response:', result)
      if (result.success) {
        setBlogs(result.data)
      } else {
        console.error('Failed to fetch blogs:', result.error)
      }
    } catch (error) {
      console.error('Failed to fetch blogs:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setCreating(true)

    try {
      const keywordsArray = formData.keywords
        .split(',')
        .map((k) => k.trim())
        .filter((k) => k.length > 0)

      const response = await fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          content: formData.content,
          keywords: keywordsArray,
          status: formData.status,
        }),
      })

      const result = await response.json()
      if (result.success) {
        setFormData({
          title: '',
          description: '',
          content: '',
          keywords: '',
          status: 'draft',
        })
        setDialogOpen(false)
        fetchBlogs()
      } else {
        alert('Failed to create blog: ' + result.error)
      }
    } catch (error) {
      console.error('Failed to create blog:', error)
      alert('Failed to create blog')
    } finally {
      setCreating(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog?')) return

    setDeleting(id)
    try {
      const response = await fetch(`/api/blog?id=${id}`, {
        method: 'DELETE',
      })

      const result = await response.json()
      if (result.success) {
        fetchBlogs()
      } else {
        alert('Failed to delete blog: ' + result.error)
      }
    } catch (error) {
      console.error('Failed to delete blog:', error)
      alert('Failed to delete blog')
    } finally {
      setDeleting(null)
    }
  }

  // Always show the blogs since data is fetched server-side
  // Disable CRUD operations if user is not authenticated
  const canEdit = user && ['admin', 'editor'].includes(user.role)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Blog Management</h1>
          <p className="mt-2 text-muted-foreground">Create, edit, and manage blogs</p>
        </div>
        {canEdit && (
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create New Blog
              </Button>
            </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleCreate}>
              <DialogHeader>
                <DialogTitle>Create New Blog</DialogTitle>
                <DialogDescription>
                  Add a new blog post to your website
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="content">Content (HTML) *</Label>
                  <Textarea
                    id="content"
                    value={formData.content}
                    onChange={(e) =>
                      setFormData({ ...formData, content: e.target.value })
                    }
                    rows={10}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="keywords">Keywords (comma-separated)</Label>
                  <Input
                    id="keywords"
                    value={formData.keywords}
                    onChange={(e) =>
                      setFormData({ ...formData, keywords: e.target.value })
                    }
                    placeholder="education, technology, AI"
                  />
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) =>
                      setFormData({ 
                        ...formData, 
                        status: value as 'published' | 'draft' 
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={creating}>
                  {creating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Create Blog
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        )}
      </div>

      {/* Blogs List */}
      <Card>
        <CardHeader>
          <CardTitle>All Blogs</CardTitle>
          <CardDescription>Manage your blog posts</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No blogs found. Create your first blog post!
            </div>
          ) : (
            <div className="space-y-4">
              {blogs.map((blog) => {
                return (
                  <div
                    key={blog.id}
                    className="flex items-start gap-4 rounded-lg border p-4 hover:bg-accent/50 transition-colors"
                  >
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-semibold">{blog.title}</h3>
                          {blog.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                              {blog.description}
                            </p>
                          )}
                          <div className="flex items-center gap-2 mt-2">
                            <Badge
                              className={
                                blog.status === 'published'
                                  ? 'bg-green-500'
                                  : 'bg-yellow-500'
                              }
                            >
                              {blog.status}
                            </Badge>
                            {blog.date_created && (
                              <span className="text-xs text-muted-foreground flex items-center">
                                <Calendar className="mr-1 h-3 w-3" />
                                {formatDate(blog.date_created)}
                              </span>
                            )}
                          </div>
                          {blog.keywords && blog.keywords.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {blog.keywords.slice(0, 3).map((keyword, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {keyword}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                          <Link href={`/blogs/${blog.id}`} target="_blank">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </Link>
                          {canEdit && (
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDelete(blog.id)}
                              disabled={deleting === blog.id}
                            >
                              {deleting === blog.id ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Trash2 className="h-4 w-4" />
                              )}
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}