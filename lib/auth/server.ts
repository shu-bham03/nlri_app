import { cookies } from 'next/headers'
import { type User, type UserRole } from './types'
import { AuthError } from '@/lib/errors'

// const AUTH_COOKIE_NAME = 'auth_user'
// const COOKIE_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

/**
 * Get the current user from cookies (Server-side)
 */
// export async function getCurrentUser(): Promise<User | null> {
//   try {
//     const cookieStore = await cookies()
//     const userCookie = cookieStore.get(AUTH_COOKIE_NAME)

//     if (!userCookie) {
//       return null
//     }

//     const user = JSON.parse(userCookie.value) as User
//     return user
//   } catch (error) {
//     console.error('Failed to get current user:', error)
//     return null
//   }
// }

// Always return a mock user for now to simulate authentication
export async function getCurrentUser(): Promise<User | null> {
  return {
    id: 'mock-user-id',
    email: 'shubham@gmail.com',
    name: 'Shubham',
    role: 'admin',
  }
}

/**
 * Check if user has required role
 */
export async function hasRole(requiredRole: UserRole | UserRole[]): Promise<boolean> {
  const user = await getCurrentUser()
  
  if (!user) return false

  const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole]
  return roles.includes(user.role)
}

/**
 * Validate that user has required role (throws error if not)
 */
export async function validateRole(requiredRole: UserRole | UserRole[]): Promise<User> {
  const user = await getCurrentUser()
  
  if (!user) {
    throw new AuthError('Authentication required')
  }

  const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole]
  if (!roles.includes(user.role)) {
    throw new AuthError('Insufficient permissions')
  }

  return user
}

/**
 * Get user role for client components
 */
export function getRolePriority(role: UserRole): number {
  const priorities: Record<UserRole, number> = {
    admin: 4,
    editor: 3,
    student: 2,
    guest: 1,
  }
  return priorities[role] || 0
}
