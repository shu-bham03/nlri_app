'use client'

import { useEffect } from 'react'
import { Button } from '@/packages/ui'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-[calc(100vh-200px)] flex-col items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-foreground">Something went wrong!</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          {error.message || 'An unexpected error occurred'}
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <Button onClick={() => reset()}>Try again</Button>
          <Button variant="outline" onClick={() => (window.location.href = '/')}>
            Go home
          </Button>
        </div>
      </div>
    </div>
  )
}
