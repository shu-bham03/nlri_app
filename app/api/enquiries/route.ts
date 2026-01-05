import { NextResponse } from 'next/server'
import { getEnquiries } from '@/lib/directus/queries'

export async function GET() {
  try {
    const enquiries = await getEnquiries()
    
    return NextResponse.json({
      success: true,
      data: enquiries,
    })
  } catch (error) {
    console.error('Error fetching enquiries:', error)
    return NextResponse.json(
      { 
        error: 'Failed to fetch enquiries',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
