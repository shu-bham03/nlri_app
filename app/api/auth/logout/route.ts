import { NextResponse } from 'next/server'
import { clearUserCookie } from '@/lib/auth/server'

export async function POST() {
  try {
    await clearUserCookie()
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Logout API error:', error)
    return NextResponse.json({ error: 'Failed to clear auth cookie' }, { status: 500 })
  }
}
