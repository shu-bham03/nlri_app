import { NextRequest, NextResponse } from 'next/server'
import { createItem } from '@directus/sdk'
import { getDirectusClient } from '@/lib/directus/client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, subject, message, program_interest } = body

    // Validate required fields
    if (!name || !phone || !subject || !message) {
      return NextResponse.json(
        { error: 'Name, phone, subject, and message are required' },
        { status: 400 }
      )
    }

    // Validate email format if provided
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { error: 'Invalid email format' },
          { status: 400 }
        )
      }
    }

    // Create enquiry in Directus
    const client = await getDirectusClient()
    const enquiry = await client.request(
      createItem('enquiry_form', {
        name,
        email: email || null,
        phone,
        subject,
        message,
        program_interest: program_interest || null,
        status: 'new',
      })
    )

    return NextResponse.json({
      success: true,
      message: 'Thank you for your enquiry. We will get back to you soon.',
      data: enquiry,
    })
  } catch (error) {
    console.error('Error creating enquiry:', error)
    return NextResponse.json(
      {
        error: 'Failed to submit enquiry. Please try again later.',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
