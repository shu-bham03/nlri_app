import { NextRequest, NextResponse } from 'next/server'
import { setUserCookie } from '@/lib/auth/server'
import { type User } from '@/lib/auth/types'

export async function POST(request: NextRequest) {
  try {
    const user: User = await request.json()
    
    await setUserCookie(user)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Login API error:', error)
    return NextResponse.json({ error: 'Failed to set auth cookie' }, { status: 500 })
  }
}
