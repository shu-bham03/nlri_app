import { generatePageMetadata } from '@/lib/seo/meta'
import { getBlogs } from '@/lib/directus/queries'
import { getAssetUrl } from '@/lib/directus/client'
import { formatDate } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle, Badge, Button } from '@/packages/ui'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Eye, ArrowRight, Sparkles } from 'lucide-react'

export const metadata = generatePageMetadata(
  'Blogs',
  'Read our latest articles, insights, and updates from NLRI'
)

export const revalidate = 600 // Revalidate every 10 minutes

export default async function BlogsPage() {
  const blogs = await getBlogs()
  console.log('blogss', blogs)

  const isNewBlog = (dateCreated?: string) => {
    if (!dateCreated) return false
    const blogDate = new Date(dateCreated)
    const now = new Date()
    const diffDays = (now.getTime() - blogDate.getTime()) / (1000 * 60 * 60 * 24)
    return diffDays <= 7
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Blogs</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Stay informed with our latest articles, insights, and educational content
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {blogs.map((blog: any) => {
          const imageUrl = blog?.thumbnail ? getAssetUrl(blog?.thumbnail) : null
          
          return (
            <Card 
              key={blog?.id} 
              className="group overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1"
            >
              {/* Thumbnail */}
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={blog?.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Eye className="h-12 w-12 text-muted-foreground" />
                  </div>
                )}
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {isNewBlog(blog?.date_created) && (
                    <Badge className="animate-pulse bg-gradient-to-r from-pink-500 to-violet-500 text-white shadow-lg">
                      <Sparkles className="mr-1 h-3 w-3" />
                      New
                    </Badge>
                  )}
                  <Badge className={blog?.status === 'published' ? 'bg-green-500 shadow-lg' : 'bg-yellow-500 shadow-lg'}>
                    {blog.status}
                  </Badge>
                </div>
              </div>

              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>{blog?.date_created ? formatDate(blog?.date_created) : 'No date'}</span>
                </div>
                
                <CardTitle className="text-xl line-clamp-2 group-hover:text-primary transition-colors">
                  {blog?.title}
                </CardTitle>
              </CardHeader>

              <CardContent>
                {blog?.description && (
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                    {blog?.description}
                  </p>
                )}

                {/* Keywords */}
                {blog?.keywords && blog?.keywords.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {blog?.keywords.slice(0, 3).map((keyword: string, idx: number) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {keyword}
                      </Badge>
                    ))}
                    {blog?.keywords.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{blog?.keywords.length - 3} more
                      </Badge>
                    )}
                  </div>
                )}

                <Link href={`/blogs/${blog.id}`}>
                  <Button className="w-full group/btn">
                    Continue Reading
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {blogs.length === 0 && (
        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground">No blogs available at the moment.</p>
        </div>
      )}
    </div>
  )
}
