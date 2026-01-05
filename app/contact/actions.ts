'use server'

import { redirect } from 'next/navigation'

export async function submitContact(formData: FormData) {
  const data = {
    name: formData.get('name') as string,
    email: formData.get('email') as string,
    phone: formData.get('phone') as string,
    subject: formData.get('subject') as string,
    message: formData.get('message') as string,
  }

  if (!data.name || !data.phone || !data.subject || !data.message) {
    throw new Error('Missing required fields')
  }

    const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
    })

    const res = await response.json()

      if (!response.ok) {
        throw new Error(res.error || 'Failed to submit enquiry')
      }
      
    redirect('/contact?success=true')
}
