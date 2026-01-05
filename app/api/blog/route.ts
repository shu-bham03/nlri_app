import { NextRequest, NextResponse } from 'next/server'
import { getDirectusClient } from '@/lib/directus/client'
import { createItem, deleteItem } from '@directus/sdk'

// POST - Create a new blog
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, content, description, keywords, thumbnail, status } = body

    // Validate required fields
    if (!title || !content) {
      return NextResponse.json(
        { success: false, error: 'Title and content are required' },
        { status: 400 }
      )
    }

    const client = await getDirectusClient()
    
    const newBlog = await client.request(
      createItem('blogs', {
        title,
        content,
        description: description || null,
        keywords: keywords || [],
        thumbnail: thumbnail || null,
        status: status || 'draft',
      })
    )

    return NextResponse.json({ success: true, data: newBlog })
  } catch (error) {
    console.error('Failed to create blog:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create blog' },
      { status: 500 }
    )
  }
}

// DELETE - Delete a blog by ID
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Blog ID is required' },
        { status: 400 }
      )
    }

    const client = await getDirectusClient()
    
    await client.request(deleteItem('blogs', id))

    return NextResponse.json({ success: true, message: 'Blog deleted successfully' })
  } catch (error) {
    console.error('Failed to delete blog:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete blog' },
      { status: 500 }
    )
  }
}
