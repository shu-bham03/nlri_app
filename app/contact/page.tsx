'use client'

import { useState } from 'react'
import { useRef } from 'react'
import { Button, Input, Label } from '@/packages/ui'
import { Mail, Phone, MapPin, Loader2, CheckCircle2 } from 'lucide-react'
const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL

export default function ContactPage() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const formRef = useRef<HTMLFormElement | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    const formData = new FormData(e.currentTarget)

    try {
      const res = await fetch(`api/enquiry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      })

      if (!res.ok) {
        throw new Error('Failed to send message')
      }

      formRef.current?.reset()
      setSuccess(true)
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />

      <div className="container mx-auto px-4 py-20">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* LEFT: INFO */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-bold leading-tight lg:text-5xl">
              Let’s start a conversation
            </h1>

            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Whether you have a question, feedback, or need assistance — our team is ready to help
              you.
            </p>

            <div className="mt-10 space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 text-primary" />
                <p className="text-muted-foreground">
                  National Livelihood Resources Institute
                  <br />
                  City, State – PIN CODE
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">+1 (234) 567-8900</span>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">info@nlri.edu</span>
              </div>
            </div>
          </div>

          {/* RIGHT: FORM */}
          <div className="relative">
            <div className="rounded-2xl border bg-background/80 p-8 shadow-xl backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <h2 className="text-2xl font-semibold">Send us a message</h2>

              <p className="mt-2 text-sm text-muted-foreground">
                We usually respond within 24 hours.
              </p>

              <form ref={formRef} onSubmit={handleSubmit} className="mt-8 grid gap-5">
                {success && (
                  <div className="mt-6 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Message sent successfully.
                  </div>
                )}

                {error && (
                  <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
                    {error}
                  </div>
                )}
                <div>
                  <Label>Name *</Label>
                  <Input name="name" required />
                </div>

                <div>
                  <Label>Email</Label>
                  <Input name="email" type="email" />
                </div>

                <div>
                  <Label>Phone *</Label>
                  <Input name="phone" required />
                </div>

                <div>
                  <Label>Subject *</Label>
                  <Input name="subject" required />
                </div>

                <div>
                  <Label>Message *</Label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  />
                </div>

                <Button disabled={loading} className="mt-2">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    'Send Message'
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* MAP SECTION */}
        <div className="mt-24 overflow-hidden rounded-2xl border">
          <iframe
            title="Location Map"
            className="h-[380px] w-full"
            loading="lazy"
            src="https://www.google.com/maps?q=New+Delhi&output=embed"
          />
        </div>
      </div>
    </section>
  )
}
