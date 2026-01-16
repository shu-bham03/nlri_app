import { readItems, readItem } from '@directus/sdk'
import {
  getDirectusClient,
  type Blog,
  type Department,
  type Program,
  type Enquiry,
  type Curriculum,
  type News,
} from './client'

// Revalidation times (in seconds)
export const REVALIDATE = {
  STATIC: false as const, // Never revalidate
  HOUR: 3600,
  DAY: 86400,
  WEEK: 604800,
}

/**
 * ======================
 * BLOGS QUERIES
 * ======================
 */
export async function getBlogs(limit?: number) {
  const client = await getDirectusClient()
  const items = await client.request(
    readItems('blogs', {
      limit: limit || -1,
      sort: ['-date_created'],
    })
  )
  return items
}

export async function getBlogBySlug(slug: string) {
  const client = await getDirectusClient()

  // First check if slug looks like a UUID and try to fetch by ID
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  if (uuidRegex.test(slug)) {
    try {
      const blog = await client.request(readItem('blogs', slug))
      return blog
    } catch {
      // Continue to title-based slug matching if UUID fetch fails
    }
  }

  // Fetch all blogs and find by generating slug from title
  const allBlogs = await client.request(
    readItems('blogs', {
      limit: -1,
    })
  )

  const matchedBlog = allBlogs.find((b: any) => {
    if (!b.title) return false
    const generatedSlug = b.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
    return generatedSlug === slug
  })

  return matchedBlog || null
}

export async function getBlogById(id: string) {
  const client = await getDirectusClient()
  return client.request(readItem('blogs', id))
}

/**
 * ======================
 * DEPARTMENT QUERIES
 * ======================
 */
export async function getDepartments() {
  const client = await getDirectusClient()
  return client.request(
    readItems('department', {
      limit: -1,
    })
  )
}

export async function getDepartmentBySlug(slug: string) {
  const client = await getDirectusClient()

  // First check if slug looks like a UUID and try to fetch by ID
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  if (uuidRegex.test(slug)) {
    try {
      const department = await client.request(readItem('department', slug))
      return department
    } catch {
      // Continue to name-based slug matching if UUID fetch fails
    }
  }

  // Fetch all departments and find by generating slug from name
  const allDepartments = await client.request(
    readItems('department', {
      limit: -1,
    })
  )

  const matchedDepartment = allDepartments.find((d: any) => {
    if (!d.name) return false
    const generatedSlug = d.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
    return generatedSlug === slug
  })

  return matchedDepartment || null
}

export async function getDepartmentById(id: string) {
  const client = await getDirectusClient()
  return client.request(readItem('department', id))
}

/**
 * ======================
 * PROGRAMS QUERIES
 * ======================
 */
export async function getPrograms() {
  const client = await getDirectusClient()
  const programs = await client.request(
    readItems('programs', {
      limit: -1,
    })
  )
  return programs
}

export async function getProgramBySlug(slug: string) {
  const client = await getDirectusClient()

  // First check if slug looks like a UUID and try to fetch by ID
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  if (uuidRegex.test(slug)) {
    try {
      const program = await client.request(readItem('programs', slug))
      return program
    } catch {
      // Continue to title-based slug matching if UUID fetch fails
    }
  }

  // Fetch all programs and find by generating slug from title
  const allPrograms = await client.request(
    readItems('programs', {
      limit: -1,
    })
  )

  const matchedProgram = allPrograms.find((p: any) => {
    if (!p.title) return false
    const generatedSlug = p.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
    return generatedSlug === slug
  })

  return matchedProgram || null
}

export async function getProgramById(id: string) {
  const client = await getDirectusClient()
  return client.request(readItem('programs', id))
}

/**
 * Courses Queries (Alias for Programs for backward compatibility)
 */
export async function getCourses() {
  return getPrograms()
}

export async function getCourseBySlug(slug: string) {
  return getProgramBySlug(slug)
}

export async function getCourseById(id: string) {
  return getProgramById(id)
}

/**
 * ======================
 * ENQUIRY QUERIES (Admin Only)
 * ======================
 */
export async function getEnquiries(limit?: number, status?: string) {
  const client = await getDirectusClient()
  const filter: any = {}
  if (status) {
    filter.status = { _eq: status }
  }
  return client.request(
    readItems('enquiry_form', {
      filter,
      limit: limit || -1,
      sort: ['-date_created'],
    })
  )
}

export async function getEnquiryById(id: string) {
  const client = await getDirectusClient()
  return client.request(readItem('enquiry_form', id))
}

export async function getAbout() {
  const client = await getDirectusClient()
  const aboutItems = await client.request(readItems('news', {
    limit: -1, // Assuming 'about' is a singleton, get the first item
  }))
  return aboutItems[0] || null
}

export async function getNewEnquiries() {
  return getEnquiries(undefined, 'new')
}

/**
 * ======================
 * CURRICULUM QUERIES
 * ======================
 */
export async function getCurriculum(programId?: string) {
  const client = await getDirectusClient()
  const filter: any = {}
  if (programId) {
    filter.program = { _eq: programId }
  }
  return client.request(
    readItems('curriculum', {
      filter,
      limit: -1,
      sort: ['semester'],
    })
  )
}

export async function getCurriculumByProgram(programSlug: string) {
  const program = await getProgramBySlug(programSlug)
  if (!program) return []
  return getCurriculum(program.id)
}

export async function getCurriculumById(id: string) {
  const client = await getDirectusClient()
  return client.request(readItem('curriculum', id))
}

/**
 * ======================
 * LEGACY/COMPATIBILITY
 * ======================
 */

// Pages - not available, returns empty
export async function getPages() {
  return []
}

export async function getPageBySlug(slug: string) {
  return null
}

// Faculty - use Department instead
export async function getFaculty() {
  return getDepartments()
}

export async function getFacultyById(id: string) {
  return getDepartmentById(id)
}

// Notices - not available (dedicated collection needed)
export async function getNotices(limit = 10) {
  return []
}

export async function getNoticeById(id: string) {
  return null
}

// Events - not available (dedicated collection needed)
export async function getEvents(limit?: number) {
  return []
}

export async function getUpcomingEvents(limit = 5) {
  return []
}

export async function getEventById(id: string) {
  return null
}

// Gallery - not available
export async function getGalleryImages(limit?: number) {
  return []
}

// Settings - not available
export async function getSettings() {
  return null
}

/**
 * Generic query function for custom queries
 */
export async function queryDirectus<T>(query: () => Promise<T>) {
  return query()
}
