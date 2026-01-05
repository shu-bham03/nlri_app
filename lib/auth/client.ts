// 'use client'

// import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
// import { type User, type UserRole, type AuthState } from './types'

// interface AuthContextType extends AuthState {
//   login: (user: User) => Promise<void>
//   logout: () => Promise<void>
//   updateUser: (user: Partial<User>) => void
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined)

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [authState, setAuthState] = useState<AuthState>({
//     user: null,
//     isAuthenticated: false,
//     isLoading: true,
//   })

//   useEffect(() => {
//     // Check for stored user on mount
//     const checkAuth = () => {
//       try {
//         const storedUser = localStorage.getItem('auth_user')
//         if (storedUser) {
//           const user = JSON.parse(storedUser) as User
//           setAuthState({
//             user,
//             isAuthenticated: true,
//             isLoading: false,
//           })
//         } else {
//           setAuthState((prev) => ({ ...prev, isLoading: false }))
//         }
//       } catch (error) {
//         console.error('Failed to parse stored user:', error)
//         setAuthState((prev) => ({ ...prev, isLoading: false }))
//       }
//     }

//     checkAuth()
//   }, [])

//   const login = async (user: User) => {
//     try {
//       // Store user in localStorage
//       localStorage.setItem('auth_user', JSON.stringify(user))
      
//       // Also call server action to set cookie
//       await fetch('/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(user),
//       })

//       setAuthState({
//         user,
//         isAuthenticated: true,
//         isLoading: false,
//       })
//     } catch (error) {
//       console.error('Login failed:', error)
//       throw error
//     }
//   }

//   const logout = async () => {
//     try {
//       // Remove from localStorage
//       localStorage.removeItem('auth_user')
      
//       // Call server action to clear cookie
//       await fetch('/api/auth/logout', { method: 'POST' })

//       setAuthState({
//         user: null,
//         isAuthenticated: false,
//         isLoading: false,
//       })
//     } catch (error) {
//       console.error('Logout failed:', error)
//       throw error
//     }
//   }

//   const updateUser = (updates: Partial<User>) => {
//     if (!authState.user) return

//     const updatedUser = { ...authState.user, ...updates }
//     localStorage.setItem('auth_user', JSON.stringify(updatedUser))
//     setAuthState((prev) => ({
//       ...prev,
//       user: updatedUser,
//     }))
//   }

//   return React.createElement(
//     AuthContext.Provider,
//     { value: { ...authState, login, logout, updateUser } },
//     children
//   )
// }

// export function useAuth() {
//   const context = useContext(AuthContext)
//   if (context === undefined) {
//     throw new Error('useAuth must be used within an AuthProvider')
//   }
//   return context
// }

// export function useUser() {
//   const { user } = useAuth()
//   return user
// }

// export function useRole(): UserRole | null {
//   const { user } = useAuth()
//   return user?.role || null
// }

// export function useHasRole(requiredRole: UserRole | UserRole[]): boolean {
//   const { user } = useAuth()
  
//   if (!user) return false

//   const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole]
//   return roles.includes(user.role)
// }
