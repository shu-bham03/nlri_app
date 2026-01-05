import { NextResponse } from 'next/server'
import { getBlogs } from '@/lib/directus/queries'

export async function GET() {
  try {
    const blogs = await getBlogs(5) // Get latest 5 blogs
    
    return NextResponse.json({
      success: true,
      data: blogs,
    })
  } catch (error) {
    console.error('Error fetching blogs:', error)
    return NextResponse.json(
      { 
        error: 'Failed to fetch blogs',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
