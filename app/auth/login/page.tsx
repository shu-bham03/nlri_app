'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/packages/ui'
// import { useAuth } from '@/hooks/use-auth'
import { type UserRole } from '@/lib/auth/types'
import { toast } from '@/packages/ui/use-toast'

const roles: { value: UserRole; label: string; description: string }[] = [
  { value: 'admin', label: 'Administrator', description: 'Full system access' },
  { value: 'editor', label: 'Editor', description: 'Content management access' },
  { value: 'student', label: 'Student', description: 'Student portal access' },
]

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [name, setName] = useState('')
  const router = useRouter()
  // const { login } = useAuth()
  console.log('role', selectedRole)

  const handleLogin = async () => {
    if (!selectedRole || !name) {
      toast({
        title: 'Error',
        description: 'Please select a role and enter your name',
        variant: 'destructive',
      })
      return
    }

    try {
      // await login({
      //   id: Math.random().toString(36).substr(2, 9),
      //   email: `${name.toLowerCase().replace(/\s+/g, '.')}@nlri.edu`,
      //   name,
      //   role: selectedRole,
      // })

      toast({
        title: 'Success',
        description: 'Logged in successfully',
      })

      router.push(`/dashboard/${selectedRole}`)
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to login',
        variant: 'destructive',
      })
    }
  }

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-200px)] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Login</CardTitle>
          <CardDescription>
            Select your role to access the system (Demo Mode)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Select Role</label>
            <div className="mt-2 space-y-2">
              {roles.map((role) => (
                <button
                  key={role.value}
                  onClick={() => setSelectedRole(role.value)}
                  className={`w-full rounded-lg border p-4 text-left transition-colors ${
                    selectedRole === role.value
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:bg-accent'
                  }`}
                >
                  <div className="font-semibold">{role.label}</div>
                  <div className="text-sm text-muted-foreground">{role.description}</div>
                </button>
              ))}
            </div>
          </div>

          <Button onClick={handleLogin} className="w-full" size="lg">
            Login
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
