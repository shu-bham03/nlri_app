import { getBlogs } from '@/lib/directus/queries'
import AdminBlogsClient from './client'

export default async function AdminBlogsPage() {
  const blogs = await getBlogs()

  return <AdminBlogsClient initialBlogs={blogs} />
}
