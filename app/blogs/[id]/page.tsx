import { notFound } from 'next/navigation'
import { getBlogById } from '@/lib/directus/queries'
import { getAssetUrl } from '@/lib/directus/client'
import { formatDate } from '@/lib/utils'
import { Badge, Button } from '@/packages/ui'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, ArrowLeft, Sparkles, Eye } from 'lucide-react'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const blog = await getBlogById(id)

  if (!blog) {
    return {
      title: 'Blog Not Found',
    }
  }

  return {
    title: blog.title,
    description: blog.description || 'Read more on NLRI blog',
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params
  const blog = await getBlogById(id)

  if (!blog) {
    notFound()
  }

  const imageUrl = blog.thumbnail ? getAssetUrl(blog.thumbnail) : null

  const isNewBlog = (dateCreated?: string) => {
    if (!dateCreated) return false
    const blogDate = new Date(dateCreated)
    const now = new Date()
    const diffDays = (now.getTime() - blogDate.getTime()) / (1000 * 60 * 60 * 24)
    return diffDays <= 7
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Back Button */}
      <Link href="/blogs">
        <Button variant="ghost" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Blogs
        </Button>
      </Link>

      {/* Blog Header */}
      <div className="mb-8">
        {/* Thumbnail */}
        {imageUrl ? (
          <div className="relative h-[400px] w-full overflow-hidden rounded-lg mb-6">
            <Image
              src={imageUrl}
              alt={blog.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        ) : (
          <div className="relative h-[400px] w-full overflow-hidden rounded-lg bg-muted mb-6 flex items-center justify-center">
            <Eye className="h-24 w-24 text-muted-foreground" />
          </div>
        )}

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge className={blog.status === 'published' ? 'bg-green-500' : 'bg-yellow-500'}>
            {blog.status}
          </Badge>
          {isNewBlog(blog.date_created) && (
            <Badge className="animate-pulse bg-gradient-to-r from-pink-500 to-violet-500 text-white">
              <Sparkles className="mr-1 h-3 w-3" />
              New
            </Badge>
          )}
          {blog.date_created && (
            <Badge variant="outline">
              <Calendar className="mr-1 h-3 w-3" />
              {formatDate(blog.date_created)}
            </Badge>
          )}
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>

        {/* Description */}
        {blog.description && (
          <p className="text-xl text-muted-foreground mb-4">
            {blog.description}
          </p>
        )}

        {/* Keywords */}
        {blog.keywords && blog.keywords.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {blog.keywords.map((keyword, idx) => (
              <Badge key={idx} variant="secondary">
                {keyword}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Blog Content */}
      <div className="prose prose-lg dark:prose-invert max-w-none">
        {blog.content ? (
          <div dangerouslySetInnerHTML={{ __html: blog.content }} />
        ) : (
          <p className="text-muted-foreground">No content available for this blog.</p>
        )}
      </div>

      {/* Back Button at Bottom */}
      <div className="mt-12 pt-8 border-t">
        <Link href="/blogs">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Blogs
          </Button>
        </Link>
      </div>
    </div>
  )
}
