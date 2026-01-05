import { z } from 'zod'

// Zod schemas for runtime validation
export const PageSchema = z.object({
  id: z.string(),
  status: z.enum(['published', 'draft', 'archived']),
  title: z.string(),
  slug: z.string(),
  content: z.string(),
  meta_title: z.string().optional(),
  meta_description: z.string().optional(),
  featured_image: z.string().optional(),
  date_created: z.string(),
  date_updated: z.string(),
})

export const CourseSchema = z.object({
  id: z.string(),
  status: z.enum(['published', 'draft']),
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  duration: z.string().optional(),
  eligibility: z.string().optional(),
  fees: z.string().optional(),
  featured_image: z.string().optional(),
  category: z.string().optional(),
  date_created: z.string(),
})

export const FacultySchema = z.object({
  id: z.string(),
  status: z.enum(['published', 'draft']),
  name: z.string(),
  designation: z.string(),
  department: z.string().optional(),
  qualifications: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  image: z.string().optional(),
  bio: z.string().optional(),
  specialization: z.array(z.string()).optional(),
  sort: z.number().optional(),
})

export const NoticeSchema = z.object({
  id: z.string(),
  status: z.enum(['published', 'draft']),
  title: z.string(),
  content: z.string().optional(),
  file: z.string().optional(),
  link: z.string().optional(),
  date_published: z.string(),
  priority: z.enum(['high', 'medium', 'low']).optional(),
  category: z.string().optional(),
})

export const EventSchema = z.object({
  id: z.string(),
  status: z.enum(['published', 'draft']),
  title: z.string(),
  description: z.string(),
  start_date: z.string(),
  end_date: z.string().optional(),
  location: z.string().optional(),
  image: z.string().optional(),
  category: z.string().optional(),
  registration_link: z.string().optional(),
})

export const GallerySchema = z.object({
  id: z.string(),
  status: z.enum(['published', 'draft']),
  title: z.string(),
  description: z.string().optional(),
  image: z.string(),
  category: z.string().optional(),
  date_created: z.string(),
  sort: z.number().optional(),
})

export const SettingsSchema = z.object({
  id: z.string(),
  site_name: z.string(),
  site_tagline: z.string().optional(),
  site_description: z.string().optional(),
  logo: z.string().optional(),
  favicon: z.string().optional(),
  contact_email: z.string().email().optional(),
  contact_phone: z.string().optional(),
  address: z.string().optional(),
  social_facebook: z.string().optional(),
  social_twitter: z.string().optional(),
  social_linkedin: z.string().optional(),
  social_instagram: z.string().optional(),
  social_youtube: z.string().optional(),
})

// Export types
export type PageType = z.infer<typeof PageSchema>
export type CourseType = z.infer<typeof CourseSchema>
export type FacultyType = z.infer<typeof FacultySchema>
export type NoticeType = z.infer<typeof NoticeSchema>
export type EventType = z.infer<typeof EventSchema>
export type GalleryType = z.infer<typeof GallerySchema>
export type SettingsType = z.infer<typeof SettingsSchema>

// Validation helpers
export function validatePage(data: unknown) {
  return PageSchema.parse(data)
}

export function validateCourse(data: unknown) {
  return CourseSchema.parse(data)
}

export function validateFaculty(data: unknown) {
  return FacultySchema.parse(data)
}

export function validateNotice(data: unknown) {
  return NoticeSchema.parse(data)
}

export function validateEvent(data: unknown) {
  return EventSchema.parse(data)
}

export function validateGallery(data: unknown) {
  return GallerySchema.parse(data)
}

export function validateSettings(data: unknown) {
  return SettingsSchema.parse(data)
}
