'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, Badge, Button } from '@/packages/ui'
import { getAssetUrl } from '@/lib/directus/client'
import { Sparkles, ArrowRight, Clock, Eye, Loader2 } from 'lucide-react'
import Image from 'next/image'

interface Blog {
  id: string
  status: string
  thumbnail?: string
  title: string
  description?: string
  keywords?: string[]
  content: string
  date_created?: string
}

export default function BlogSection() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null)

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    try {
      const response = await fetch('/api/blogs')
      const result = await response.json()
      if (result.success) {
        setBlogs(result.data)
      }
    } catch (error) {
      console.error('Failed to fetch blogs:', error)
    } finally {
      setLoading(false)
    }
  }

  const isNewBlog = (dateCreated?: string) => {
    if (!dateCreated) return false
    const blogDate = new Date(dateCreated)
    const now = new Date()
    const diffDays = (now.getTime() - blogDate.getTime()) / (1000 * 60 * 60 * 24)
    return diffDays <= 7 // Consider blog as new if created within last 7 days
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (selectedBlog) {
    return (
      <div className="space-y-6 animate-in fade-in duration-300">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Blog Details</h2>
          <Button onClick={() => setSelectedBlog(null)} variant="outline">
            Back to Blogs
          </Button>
        </div>
        
        <Card className="overflow-hidden">
          {selectedBlog.thumbnail && (
            <div className="relative h-64 w-full">
              <Image
                src={getAssetUrl(selectedBlog.thumbnail) || ''}
                alt={selectedBlog.title}
                fill
                className="object-cover"
              />
            </div>
          )}
          
          <CardHeader className="space-y-4">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className={selectedBlog.status === 'published' ? 'bg-green-500' : 'bg-yellow-500'}>
                {selectedBlog.status}
              </Badge>
              {isNewBlog(selectedBlog.date_created) && (
                <Badge className="bg-gradient-to-r from-pink-500 to-violet-500 animate-pulse">
                  <Sparkles className="h-3 w-3 mr-1" />
                  New
                </Badge>
              )}
            </div>
            
            <h1 className="text-3xl font-bold">{selectedBlog.title}</h1>
            
            {selectedBlog.description && (
              <p className="text-lg text-muted-foreground">{selectedBlog.description}</p>
            )}
            
            {selectedBlog.keywords && selectedBlog.keywords.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedBlog.keywords.map((keyword, idx) => (
                  <Badge key={idx} variant="outline">
                    {keyword}
                  </Badge>
                ))}
              </div>
            )}
          </CardHeader>
          
          <CardContent>
            <div 
              className="prose prose-slate max-w-none"
              dangerouslySetInnerHTML={{ __html: selectedBlog.content }}
            />
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Latest Blogs</h2>
        <Button variant="link" className="gap-2">
          View All
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {blogs.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <p>No blogs available</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => {
            const imageUrl = blog.thumbnail ? getAssetUrl(blog.thumbnail) : null
            
            return (
              <Card
                key={blog.id}
                className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer border-2 hover:border-primary/50"
                onClick={() => setSelectedBlog(blog)}
              >
                <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={blog.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Eye className="h-16 w-16 text-primary/30" />
                    </div>
                  )}
                  
                  {/* Status & New Badge */}
                  <div className="absolute top-3 right-3 flex gap-2">
                    {isNewBlog(blog.date_created) && (
                      <Badge className="bg-gradient-to-r from-pink-500 to-violet-500 animate-pulse shadow-lg">
                        <Sparkles className="h-3 w-3 mr-1" />
                        New
                      </Badge>
                    )}
                    <Badge className={blog.status === 'published' ? 'bg-green-500 shadow-lg' : 'bg-yellow-500 shadow-lg'}>
                      {blog.status}
                    </Badge>
                  </div>
                  
                  {/* Date */}
                  {blog.date_created && (
                    <div className="absolute bottom-3 left-3">
                      <Badge variant="secondary" className="backdrop-blur-sm bg-black/50 text-white">
                        <Clock className="h-3 w-3 mr-1" />
                        {new Date(blog.date_created).toLocaleDateString()}
                      </Badge>
                    </div>
                  )}
                </div>

                <CardHeader className="space-y-3">
                  <h3 className="text-xl font-bold line-clamp-2 group-hover:text-primary transition-colors">
                    {blog.title}
                  </h3>
                  
                  {blog.description && (
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {blog.description}
                    </p>
                  )}
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Keywords */}
                  {blog.keywords && blog.keywords.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {blog.keywords.slice(0, 3).map((keyword, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {keyword}
                        </Badge>
                      ))}
                      {blog.keywords.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{blog.keywords.length - 3} more
                        </Badge>
                      )}
                    </div>
                  )}

                  {/* Read More Button */}
                  <div className="pt-2 flex items-center justify-between border-t">
                    <span className="text-sm font-semibold text-primary group-hover:underline">
                      Read Full Blog
                    </span>
                    <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
